import styles from './grid.module.css';

type GridProps = {
    children: React.ReactNode;
};

export const Grid = ({ children }: GridProps) => {
    return <div className={styles.grid}>{children}</div>;
};
