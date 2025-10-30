import withAuth from '@/components/withAuth';
import PromotionsList from './promotions-list';

function DashboardPage() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="flex-grow pb-24">
          {/* Top App Bar */}
          <div className="flex items-center bg-card-light dark:bg-card-dark p-4 pb-3 justify-between sticky top-0 z-10 border-b border-border-light dark:border-border-dark">
            <div className="flex items-center gap-3">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuA9XfGtWA0nR8x2dUcZDxX9jKOkH3LaZDHURu_WOHoo9Qwt_ziMeGVM95aPJ8iCjHHR-AkbHiaOK0up36Y75SaLkdmB9Brg5bwevZqMPOGmjCvpO4OUxz9dg0EeupUI2RmNBWV_vGxDlQcn364VOzVCUD-SU8_V5sL17J6Uoz2PDI8pNeHGE67S_pYOkQkzAvhgu9bkJLQH49llrlaznWSW-y10mDmXmsKDvJhgdCOgQDyr1q1RZjRCH_9KngMWzGAVSNy6fMqYqE-k")`}}></div>
              <h2 className="text-text-light-primary dark:text-text-dark-primary text-lg font-bold leading-tight tracking-[-0.015em]">Olá, Supermercado XYZ</h2>
            </div>
            <div className="flex w-12 items-center justify-end">
              <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 text-text-light-primary dark:text-text-dark-primary">
                <span className="material-symbols-outlined text-2xl">notifications</span>
              </button>
            </div>
          </div>

          {/* Stats Section Placeholder */}
          <div className="flex flex-wrap gap-4 p-4">
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-4 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
              <p className="text-text-light-secondary dark:text-text-dark-secondary text-sm font-medium leading-normal">Visualizações</p>
              <p className="text-text-light-primary dark:text-text-dark-primary tracking-tight text-3xl font-bold leading-tight">1,204</p>
              <p className="text-[#4CAF50] text-sm font-medium leading-normal flex items-center gap-1"><span className="material-symbols-outlined text-base">arrow_upward</span>+5.2%</p>
            </div>
            {/* Other stats cards omitted for brevity */}
          </div>

          {/* Section Header with CTA */}
          <div className="flex justify-between items-center px-4 pb-3 pt-5">
            <h2 className="text-text-light-primary dark:text-text-dark-primary text-xl font-bold leading-tight tracking-[-0.015em]">Minhas Promoções</h2>
            <a href="/dashboard/promotions/create" className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-primary/90 transition-colors">
              <span className="material-symbols-outlined text-lg">add</span>
              <span>Criar Nova</span>
            </a>
          </div>

          <PromotionsList />
        </div>
      </div>
    </div>
  );
}

export default withAuth(DashboardPage);