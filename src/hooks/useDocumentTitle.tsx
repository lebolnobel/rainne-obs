import * as React from 'react';

const useDocumentTitle = (title?: string): void => {
  React.useEffect(() => {
    document.title = title
      ? `${title} | Raînne - comptage`
      : "Raînne : outil de comptage, pour l'opération Sauvetage des batraciens";
  }, [title]);
};

export default useDocumentTitle;
