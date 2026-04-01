import { ArrowRight, FileText, ClipboardList, ArrowDownToLine, Plus } from 'lucide-react';
import styles from './RecentAnalyzedSection.module.css';

export default function RecentAnalyzedSection() {
  return (
    <section className={styles.recentSection}>
      <div className={styles.sectionHeader}>
        <h3 className={styles.title}>Recently Analyzed</h3>
        <a href="#" className={styles.viewLink}>
          View Library <ArrowRight size={16} />
        </a>
      </div>

      <div className={styles.grid}>
        
        {/* Card 1 */}
        <div className={styles.recordCard}>
          <div className={`${styles.imageWrapper} ${styles.imgTheme1}`}>
             <FileText size={48} strokeWidth={1} color="#1e293b" className={styles.placeholderIcon} />
          </div>
          <h4 className={styles.recordTitle}>Quantum_Computing_Thesis...</h4>
          <p className={styles.recordTime}>Last analyzed 2h ago</p>
        </div>

        {/* Card 2 */}
        <div className={styles.recordCard}>
          <div className={`${styles.imageWrapper} ${styles.imgTheme2}`}>
             <ClipboardList size={48} strokeWidth={1} color="#64748b" className={styles.placeholderIcon} />
          </div>
          <h4 className={styles.recordTitle}>Smart_Contract_Audit_v2.pdf</h4>
          <p className={styles.recordTime}>Last analyzed 5h ago</p>
        </div>

        {/* Card 3 */}
        <div className={styles.recordCard}>
           <div className={`${styles.imageWrapper} ${styles.imgTheme3}`}>
             <div className={styles.downloadViz}>
               <div className={styles.bar}></div>
               <ArrowDownToLine size={32} strokeWidth={2} color="#94a3b8" />
             </div>
          </div>
          <h4 className={styles.recordTitle}>Global_Market_Trends_2024...</h4>
          <p className={styles.recordTime}>Last analyzed Yesterday</p>
        </div>

        {/* New Analysis Card */}
        <div className={styles.newAnalysisCard}>
          <div className={styles.newPlusWrapper}>
            <Plus size={24} color="var(--text-muted)" />
          </div>
          <span className={styles.newText}>NEW ANALYSIS</span>
        </div>

      </div>
    </section>
  );
}
