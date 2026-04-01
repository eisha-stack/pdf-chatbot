import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.copyright}>
        &copy; 2024 Intelligent Canvas by Azure Ledger. All rights reserved.
      </div>
      <div className={styles.links}>
        <a href="#">Data Sovereignty</a>
        <a href="#">API Documentation</a>
        <a href="#">Support Center</a>
      </div>
    </footer>
  );
}
