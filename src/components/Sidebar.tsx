import { Cloud, Folder, MessageSquare, Settings, Plus, User } from 'lucide-react';
import styles from './Sidebar.module.css';
import Image from 'next/image';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoSection}>
        <div className={styles.brand}>
          <div className={styles.logoIcon}>
            <Cloud size={20} color="#fff" />
          </div>
          <span className={styles.logoText}>Intelligent Canvas</span>
        </div>
        <div className={styles.subBrand}>ACADEMIC WORKSPACE</div>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li className={`${styles.navItem} ${styles.active}`}>
            <Folder size={18} />
            <span>Library</span>
          </li>
          <li className={styles.navItem}>
            <MessageSquare size={18} />
            <span>Chat</span>
          </li>
          <li className={styles.navItem}>
            <Settings size={18} />
            <span>Settings</span>
          </li>
        </ul>
      </nav>

      <div className={styles.bottomSection}>
        <button className={styles.uploadButton}>
          <Plus size={16} />
          Upload PDF
        </button>

        <div className={styles.userProfile}>
          <div className={styles.avatar}>
            <User size={20} color="#fff" />
          </div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>Academic User</div>
            <div className={styles.userRole}>Premium Account</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
