export const validateTitle = (title:string):string | null => {
  if(!title) return 'Название обязательно!';
  if(title.length<3) return 'Название должно быть не менее 3 символов';
  if(title.length>50) return 'название должно быть не более 50 символов';
  return null
}

export const validateDescription = (description: string):string | null => {
  if(!description) return 'Описание обязательно!';
  if(description.length>500) return 'Описание должно быть не более 500 символов';
  return null
}

export const validateType = (type: string): string | null => {
  if (!type) return 'Тип навыка обязателен';
  return null;
};

export const validateCategory = (category: string): string | null => {
  if (!category) return 'Категория обязательна';
  return null;
};

export const validateImage = (file: File | undefined): string | null => {
  if (!file) return null;
  
  if (file.size > 2 * 1024 * 1024) return 'Размер файла не должен превышать 2 MB';
  
  const allowedTypes = ['image/jpeg', 'image/png'];
  if (!allowedTypes.includes(file.type)) return 'Допустимы только JPEG и PNG файлы';
  
  return null;
};

export const validateTags = (tags: string[]): string | null => {
  if (tags.length > 5) return 'Не более 5 тегов';
  return null;
};