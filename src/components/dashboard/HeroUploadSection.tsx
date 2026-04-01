import { FileUp, Lock } from 'lucide-react';
import styles from './HeroUploadSection.module.css';

export default function HeroUploadSection() {
  return (
    <section className={styles.heroSection}>
      <h2 className={styles.heroTitle}>Synthesize knowledge from any document.</h2>
      <p className={styles.heroSubtitle}>
        Upload your academic papers, legal contracts, or technical manuals and let AI 
        transform static text into an interactive conversation.
      </p>

      <div className={styles.uploadBox}>
        <div className={styles.uploadIconWrapper}>
          <FileUp size={24} color="var(--primary)" />
        </div>
        
        <h3 className={styles.dropTitle}>Drop your PDF here</h3>
        <p className={styles.dropSubtitle}>
          Support for searchable PDFs, scanned documents, 
          <br/>and multi-page manuscripts up to 50MB.
        </p>

        <div className={styles.actionButtons}>
          <button className={styles.primaryBtn}>Select File</button>
          <button className={styles.secondaryBtn}>From Drive</button>
        </div>

        <div className={styles.secureText}>
          <Lock size={12} />
          <span>All files are encrypted and processed privately.</span>
        </div>
      </div>
    </section>
  );
}
