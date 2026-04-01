import { Search, Bell, CircleHelp } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <h1 className={styles.title}>Azure Ledger</h1>
        <nav className={styles.headerNav}>
          <a href="#" className={styles.activeLink}>Documents</a>
          <a href="#">Insights</a>
          <a href="#">Archive</a>
        </nav>
      </div>

      <div className={styles.rightSection}>
        <div className={styles.searchBar}>
          <Search size={16} className={styles.searchIcon} />
          <input type="text" placeholder="Search archive..." className={styles.searchInput} />
        </div>
        
        <div className={styles.iconActions}>
          <button className={styles.iconButton}>
            <Bell size={20} />
          </button>
          <button className={styles.iconButton}>
            <CircleHelp size={20} />
          </button>
        </div>

        <button className={styles.newSessionBtn}>
          New Session
        </button>
      </div>
    </header>
  );
}
