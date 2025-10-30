'use client';

import { useState } from 'react';
import CreatePromotionForm from './create-promotion-form';
import { supabase } from '@/lib/supabaseClient';
import withAuth from '@/components/withAuth';

function CreatePromotionPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: 'Combo Pizza G + Refri 2L',
    description: 'Pizza grande de qualquer sabor do cardápio tradicional mais um refrigerante de 2 litros (Coca-cola ou Guaraná).',
    originalPrice: '55,00',
    promoPrice: '39,90',
    expirationDate: '31/12/2024',
    imageFile: null as File | null,
  });

  const handleNext = () => setStep((s) => Math.min(s + 1, 3));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleSave = async () => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      alert('Você precisa estar logado para criar uma promoção.');
      return;
    }

    if (!formData.imageFile) {
      alert('Por favor, selecione uma imagem para a promoção.');
      return;
    }

    // Get store_id for the current user
    const { data: storeData, error: storeError } = await supabase
      .from('stores')
      .select('id')
      .eq('owner_id', user.id)
      .single();

    if (storeError || !storeData) {
      alert('Erro ao encontrar a loja do usuário: ' + (storeError?.message || 'Loja não encontrada.'));
      return;
    }
    const storeId = storeData.id;


    // 1. Upload image to Supabase Storage
    const fileExt = formData.imageFile.name.split('.').pop();
    const fileName = `${user.id}/${Math.random()}.${fileExt}`;
    const filePath = `promotion-images/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('promotions')
      .upload(filePath, formData.imageFile);

    if (uploadError) {
      alert('Erro ao enviar a imagem: ' + uploadError.message);
      return;
    }

    // 2. Get public URL of the uploaded image
    const { data: urlData } = supabase.storage.from('promotions').getPublicUrl(filePath);
    const imageUrl = urlData.publicUrl;

    // 3. Save promotion to the database
    const { error: dbError } = await supabase.from('promotions').insert({
      store_id: storeId,
      title: formData.title,
      description: formData.description,
      original_price: parseFloat(formData.originalPrice.replace(',', '.')),
      promotional_price: parseFloat(formData.promoPrice.replace(',', '.')),
      expiration_date: formData.expirationDate, // Ensure this is in a valid date format for your DB
      image_url: imageUrl,
    });

    if (dbError) {
      alert('Erro ao salvar a promoção: ' + dbError.message);
    } else {
      alert('Promoção salva com sucesso!');
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark">
      <div className="relative flex w-full flex-col group/design-root">
        <header className="sticky top-0 z-10 flex items-center bg-surface-light dark:bg-surface-dark p-4 pb-2 justify-between border-b border-border-light dark:border-border-dark">
          <div className="flex size-12 shrink-0 items-center justify-start">
            <button onClick={handleBack} disabled={step === 1} className="disabled:opacity-50">
              <span className="material-symbols-outlined text-text-light dark:text-text-dark">arrow_back</span>
            </button>
          </div>
          <h1 className="text-lg font-bold tracking-[-0.015em] flex-1 text-center text-text-light dark:text-text-dark">Criar Nova Promoção</h1>
          <div className="flex w-12 items-center justify-end">
            <button onClick={handleSave} className="text-sm font-bold text-primary dark:text-primary">Salvar</button>
          </div>
        </header>

        <main className="flex-1 space-y-6 p-4">
          <CreatePromotionForm
            step={step}
            formData={formData}
            setFormData={setFormData}
          />
        </main>

        <footer className="sticky bottom-0 z-10 grid grid-cols-2 gap-4 border-t border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className="flex h-14 w-full items-center justify-center rounded-full border border-primary text-base font-bold text-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Voltar
          </button>
          <button
            onClick={step === 3 ? handleSave : handleNext}
            className="flex h-14 w-full items-center justify-center rounded-full bg-primary text-base font-bold text-white"
          >
            {step === 3 ? 'Publicar' : 'Continuar'}
          </button>
        </footer>
      </div>
    </div>
  );
}

export default withAuth(CreatePromotionPage);