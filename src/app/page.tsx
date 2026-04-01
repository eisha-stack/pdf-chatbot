import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroUploadSection from '@/components/dashboard/HeroUploadSection';
import WorkflowSection from '@/components/dashboard/WorkflowSection';
import RecentAnalyzedSection from '@/components/dashboard/RecentAnalyzedSection';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.appContainer}>
      <Sidebar />
      <div className={styles.mainContent}>
        <Header />
        <main className={styles.scrollableArea}>
          <div className={styles.dashboardContent}>
            <HeroUploadSection />
            <WorkflowSection />
            <RecentAnalyzedSection />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
