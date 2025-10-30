'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

// Define the type for a promotion
interface Promotion {
  id: string;
  title: string;
  image_url: string;
  promotional_price: number;
  // Add other fields as necessary from your schema
}

export default function PromotionsList() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPromotions = async () => {
      // In a real app, you'd filter by the logged-in merchant's store_id
      const { data, error } = await supabase
        .from('promotions')
        .select('*');

      if (error) {
        setError(error.message);
        console.error('Error fetching promotions:', error);
      } else {
        setPromotions(data as Promotion[]);
      }
      setLoading(false);
    };

    fetchPromotions();
  }, []);

  if (loading) {
    return <p className="p-4">Carregando promoções...</p>;
  }

  if (error) {
    return <p className="p-4 text-red-500">Erro ao carregar promoções: {error}</p>;
  }

  if (promotions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 mt-10">
        <span className="material-symbols-outlined text-6xl text-text-light-secondary/50 dark:text-text-dark-secondary/50 mb-4">storefront</span>
        <h3 className="text-lg font-bold text-text-light-primary dark:text-text-dark-primary">Nenhuma promoção criada</h3>
        <p className="text-text-light-secondary dark:text-text-dark-secondary mt-1 mb-6 max-w-xs">Crie sua primeira promoção para atrair estudantes para sua loja!</p>
        <a href="/dashboard/promotions/create" className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-bold text-white shadow-lg hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined text-xl">add_circle</span>
            <span>Criar Primeira Promoção</span>
        </a>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 px-4">
      {promotions.map((promo) => (
        <div key={promo.id} className="flex items-center gap-4 bg-card-light dark:bg-card-dark p-3 rounded-lg border border-border-light dark:border-border-dark shadow-sm">
          <div className="flex items-center gap-4 flex-1">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14 shrink-0"
              style={{ backgroundImage: `url(${promo.image_url})` }}
              data-alt={promo.title}
            ></div>
            <div className="flex flex-col justify-center">
              <p className="text-text-light-primary dark:text-text-dark-primary text-base font-medium leading-normal line-clamp-1">{promo.title}</p>
              <p className="text-[#4CAF50] text-sm font-normal leading-normal line-clamp-2">
                Ativo - R$ {promo.promotional_price.toFixed(2).replace('.', ',')}
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <button className="text-text-light-secondary dark:text-text-dark-secondary flex size-8 items-center justify-center rounded-full hover:bg-background-light dark:hover:bg-background-dark">
              <span className="material-symbols-outlined text-2xl">more_vert</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}