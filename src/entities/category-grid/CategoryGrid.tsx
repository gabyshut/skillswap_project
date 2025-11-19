import { Grid } from '../../shared/ui/grid/grid';
import styles from './CategoryGrid.module.css';
import type { ReactNode } from 'react';

type CategoryGridProps = {
    name: string;
    children: ReactNode;
    button: ReactNode;
};

export const CategoryGrid = ({ name, children, button }: CategoryGridProps) => {
    return (
        <div>
            <div className={styles.header}>
                <h1>{name}</h1>
                {button}
            </div>
            <Grid>{children}</Grid>
        </div>
    );
};
