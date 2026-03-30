import style from './Pagination.module.css';
export const Pagination = ({
    currentPage,
    total,
    limit,
    onPageChange,
}: {
    currentPage: number;
    total: number;
    limit: number;
    onPageChange: (page: number) => void;
}) => {
    const totalPages = Math.ceil(total / limit);

    return (
        <div className={style.pagination}>
            <button
                className={style.button}
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 0}
            >
                Prev
            </button>
            <span>{currentPage + 1} / {totalPages}</span>
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage + 1 >= totalPages}
                className={style.button}
            >
                Next
            </button>
        </div>
    );
};