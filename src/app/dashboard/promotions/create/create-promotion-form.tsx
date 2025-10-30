'use client';

import { useState } from 'react';

interface CreatePromotionFormProps {
  step: number;
  formData: any;
  setFormData: (data: any) => void;
}

export default function CreatePromotionForm({ step, formData, setFormData }: CreatePromotionFormProps) {
  const [previewImage, setPreviewImage] = useState<string | null>("https://lh3.googleusercontent.com/aida-public/AB6AXuCB0X1bvHTgUhnINhsi6d-eE1_jl1NAkO5u9da1Hj_irBEUzr9UB30m8sh5m-92WwOMHYiD1I9KokomvbVr-F5oG9V43uJe71VAaK0g8GdTJoL8m4fYBh6GNncCvfJ4OjIuZRhGKVYukN5shVq8atXqzXHJfHLsQOH7XCD9Wh0rpNfWzo3LM2qqLByRUwwoGrBv0Ok531c7YA393MoIcoAK7rMX56PvdnkcgBo0st5lKBRQm_w0kbJvL7ER29AKmYIK88oa3aVDeCLz");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData({ ...formData, imageFile: file });
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const discount = formData.originalPrice && formData.promoPrice ? Math.round(((parseFloat(formData.originalPrice.replace(',', '.')) - parseFloat(formData.promoPrice.replace(',', '.'))) / parseFloat(formData.originalPrice.replace(',', '.'))) * 100) : 0;

  return (
    <>
      <div className="px-4 pt-6 pb-2 bg-background-light dark:bg-background-dark">
        <div className="flex w-full items-center gap-2">
          <div className={`flex flex-1 flex-col gap-1 items-center`}>
            <p className={`text-sm font-medium ${step >= 1 ? 'text-primary' : 'text-text-muted-light dark:text-text-muted-dark'}`}>Passo 1</p>
            <div className={`h-1 w-full rounded-full ${step >= 1 ? 'bg-primary' : 'bg-border-light dark:bg-border-dark'}`}></div>
          </div>
          <div className={`flex flex-1 flex-col gap-1 items-center`}>
            <p className={`text-sm font-medium ${step >= 2 ? 'text-primary' : 'text-text-muted-light dark:text-text-muted-dark'}`}>Passo 2</p>
            <div className={`h-1 w-full rounded-full ${step >= 2 ? 'bg-primary' : 'bg-border-light dark:bg-border-dark'}`}></div>
          </div>
          <div className={`flex flex-1 flex-col gap-1 items-center`}>
            <p className={`text-sm font-medium ${step >= 3 ? 'text-primary' : 'text-text-muted-light dark:text-text-muted-dark'}`}>Passo 3</p>
            <div className={`h-1 w-full rounded-full ${step >= 3 ? 'bg-primary' : 'bg-border-light dark:bg-border-dark'}`}></div>
          </div>
        </div>
      </div>

      <section>
        <h2 className="px-1 pb-3 text-lg font-bold leading-tight tracking-[-0.015em] text-text-light dark:text-text-dark">Preview da Promoção</h2>
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-surface-light dark:bg-surface-dark overflow-hidden border border-border-light dark:border-border-dark">
          <div className="w-full bg-center bg-no-repeat aspect-[16/9] bg-cover" style={{ backgroundImage: `url(${previewImage})` }}></div>
          <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-2 p-4">
            <p className="text-sm font-normal text-text-muted-light dark:text-text-muted-dark">Válido até {formData.expirationDate}</p>
            <p className="text-xl font-bold leading-tight tracking-[-0.015em] text-text-light dark:text-text-dark">{formData.title || "Título da sua promoção"}</p>
            <div className="flex items-end gap-3 justify-between">
              <div className="flex flex-col gap-0.5">
                <p className="text-base font-normal text-text-muted-light dark:text-text-muted-dark line-through">De R$ {formData.originalPrice || '0,00'}</p>
                <p className="text-2xl font-bold text-primary">Por R$ {formData.promoPrice || '0,00'}</p>
              </div>
              {discount > 0 && (
                <div className="rounded-lg bg-accent/20 px-3 py-1.5">
                  <p className="font-bold text-accent text-sm">-{discount}%</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {step === 1 && (
        <section className="space-y-4">
          <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] px-1">Passo 1: Informações Básicas</h3>
          <div className="flex flex-col">
            <label className="text-base font-medium leading-normal pb-2 text-text-light dark:text-text-dark" htmlFor="title">Título da Promoção</label>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark focus:border-primary dark:focus:border-primary h-14 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark p-[15px] text-base font-normal leading-normal"
              id="title"
              placeholder="Ex: Combo Pizza + Refri"
              type="text"
              value={formData.title}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex flex-col">
            <label className="text-base font-medium leading-normal pb-2 text-text-light dark:text-text-dark" htmlFor="description">Descrição</label>
            <textarea
              className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark focus:border-primary dark:focus:border-primary min-h-28 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark p-[15px] text-base font-normal leading-normal"
              id="description"
              placeholder="Descreva os detalhes da sua promoção..."
              value={formData.description}
              onChange={handleInputChange}
            ></textarea>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="space-y-4">
          <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] px-1">Passo 2: Preço e Validade</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="text-base font-medium leading-normal pb-2 text-text-light dark:text-text-dark" htmlFor="originalPrice">Preço Original ("De")</label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted-light dark:text-text-muted-dark">R$</span>
                <input
                  className="form-input w-full rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark focus:border-primary dark:focus:border-primary h-14 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark pl-9 pr-3 py-2 text-base"
                  id="originalPrice"
                  inputMode="decimal"
                  placeholder="0,00"
                  type="text"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-base font-medium leading-normal pb-2 text-text-light dark:text-text-dark" htmlFor="promoPrice">Preço com Desconto ("Por")</label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted-light dark:text-text-muted-dark">R$</span>
                <input
                  className="form-input w-full rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark focus:border-primary dark:focus:border-primary h-14 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark pl-9 pr-3 py-2 text-base"
                  id="promoPrice"
                  inputMode="decimal"
                  placeholder="0,00"
                  type="text"
                  value={formData.promoPrice}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col">
            <label className="text-base font-medium leading-normal pb-2 text-text-light dark:text-text-dark" htmlFor="expirationDate">Data de Validade</label>
            <div className="relative">
              <input
                className="form-input w-full rounded-lg text-text-light dark:text-text-dark focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark focus:border-primary dark:focus:border-primary h-14 placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark pl-3 pr-10 py-2 text-base"
                id="expirationDate"
                placeholder="DD/MM/AAAA"
                type="text"
                value={formData.expirationDate}
                onChange={handleInputChange}
              />
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-text-muted-light dark:text-text-muted-dark">
                <span className="material-symbols-outlined">calendar_today</span>
              </span>
            </div>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="space-y-4">
          <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] px-1">Passo 3: Mídia</h3>
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border-light dark:border-border-dark bg-surface-light/50 dark:bg-surface-dark/50 p-6 text-center">
            <div className="flex items-center justify-center size-16 rounded-full bg-primary/20 mb-4">
              <span className="material-symbols-outlined text-primary text-3xl">add_photo_alternate</span>
            </div>
            <p className="text-base font-medium text-text-light dark:text-text-dark">Adicionar imagem da promoção</p>
            <p className="text-sm text-text-muted-light dark:text-text-muted-dark pb-4">Arraste ou clique para enviar</p>
            <input type="file" id="imageFile" className="hidden" onChange={handleFileChange} accept="image/*" />
            <label htmlFor="imageFile" className="rounded-full bg-primary/20 px-6 py-2.5 text-sm font-bold text-primary cursor-pointer">
              Escolher Arquivo
            </label>
          </div>
        </section>
      )}
    </>
  );
}