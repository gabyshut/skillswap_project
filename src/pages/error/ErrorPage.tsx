import React, { memo } from 'react';
import styles from './ErrorPage.module.css';
import Button from '../../shared/ui/Button/Button';

interface FullErrorPageProps {
    errorType: '404' | '500';
}

export type ErrorPageProps = {
    title: string;
    message?: string;
    image?: string;
};

export const ErrorPage: React.FC<ErrorPageProps> = ({
    title,
    message,
    image,
}: ErrorPageProps) => {
    return (
        <>
            <div className={styles.errorPage}>
                <img className={styles.errorImage} src={image}></img>
                <h2 className={styles.errorTitle}>{title}</h2>
                <p className={styles.errorMessage}>{message}</p>
                <div className={styles.errorButtons}>
                    <Button
                        text='Сообщить об ошибке'
                        color='secondary'
                    ></Button>
                    <Button text='На главную'></Button>
                </div>
            </div>
        </>
    );
};

const ErrorsPage: React.FC<FullErrorPageProps> = ({
    errorType,
}: FullErrorPageProps) => {
    const errorData: Record<'404' | '500', ErrorPageProps> = {
        '404': {
            title: 'Страница не найдена',
            message:
                'К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже',
            image: 'src/stories/assets/error404.svg',
        },
        '500': {
            title: 'На сервере произошла ошибка',
            message: 'Попробуйте позже или вернитесь на главную страницу',
            image: 'src/stories/assets/error500.svg',
        },
    };

    const data = errorData[errorType];

    return (
        <div className={styles.errorPage}>
            <ErrorPage
                title={data.title}
                message={data.message}
                image={data.image}
            />
        </div>
    );
};

export default memo(ErrorsPage);
