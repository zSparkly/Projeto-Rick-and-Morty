import { Button } from "./Button";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-3">
      {currentPage > 1 && (
        <Button
          buttonLabel="Anterior"
          handleClick={() => onPageChange(currentPage - 1)}
          variant="neutro"
        />
      )}
      <span className="text-sm text-slate-300">
        Página {currentPage} de {totalPages}
      </span>
      {currentPage < totalPages && (
        <Button
          buttonLabel="Próxima"
          handleClick={() => onPageChange(currentPage + 1)}
          variant="neutro"
        />
      )}
    </div>
  );
}
