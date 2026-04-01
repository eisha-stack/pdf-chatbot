import { CloudUpload, BarChart3, MessageSquareText } from 'lucide-react';
import styles from './WorkflowSection.module.css';

export default function WorkflowSection() {
  return (
    <section className={styles.workflowSection}>
      <h3 className={styles.sectionTitle}>The Analysis Workflow</h3>
      
      <div className={styles.cardsGrid}>
        
        <div className={styles.card}>
          <div className={styles.bgNumber}>1</div>
          <div className={styles.iconWrapper}>
            <CloudUpload size={20} color="var(--primary)" />
          </div>
          <h4 className={styles.cardTitle}>Upload</h4>
          <p className={styles.cardDesc}>
            Securely ingest your document. Our system performs high-fidelity 
            OCR and structural mapping to understand layouts, tables, and citations.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.bgNumber}>2</div>
          <div className={styles.iconWrapper}>
            <BarChart3 size={20} color="var(--primary)" />
          </div>
          <h4 className={styles.cardTitle}>Analyze</h4>
          <p className={styles.cardDesc}>
            Our AI models construct a semantic graph of the content, 
            identifying key themes, data points, and complex relationships across chapters.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.bgNumber}>3</div>
          <div className={styles.iconWrapper}>
            <MessageSquareText size={20} color="var(--primary)" />
          </div>
          <h4 className={styles.cardTitle}>Chat</h4>
          <p className={styles.cardDesc}>
            Ask anything. Get summarized insights, extract specific data, 
            or generate entire bibliographies based purely on your uploaded context.
          </p>
        </div>
        
      </div>
    </section>
  );
}
