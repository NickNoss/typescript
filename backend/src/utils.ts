import { NewDiaryEntry, Weather, Visibility } from './types';

const isString = (text: unknown): text is string =>
  typeof text === 'string' || text instanceof String;

const parseComment = (comment: unknown): string => {
  if (!isString(comment)) {
    throw new Error('Incorrect or missing comment');
  }
  return comment;
};

const isDate = (date: string): boolean => Boolean(Date.parse(date));

const parseDate = (date: unknown): string => {
  if (!isString(date) || !isDate(date)) {
    throw new Error('Incorrect date: ' + date);
  }
  return date;
};

const isWeather = (param: string): param is Weather =>
  Object.values(Weather).includes(param as Weather);

const parseWeather = (weather: unknown): Weather => {
  if (!isString(weather) || !isWeather(weather)) {
    throw new Error('Incorrect weather: ' + weather);
  }
  return weather;
};

const isVisibility = (param: string): param is Visibility =>
  Object.values(Visibility).includes(param as Visibility);

const parseVisibility = (visibility: unknown): Visibility => {
  if (!isString(visibility) || !isVisibility(visibility)) {
    throw new Error('Incorrect visibility: ' + visibility);
  }
  return visibility;
};

const toNewDiaryEntry = (object: unknown): NewDiaryEntry => {
  if (!object || typeof object !== 'object') {
    throw new Error('Incorrect or missing data');
  }

  // Typecast object to a record so TypeScript allows property access
  const obj = object as Record<string, unknown>;

  if ('date' in obj && 'weather' in obj && 'visibility' in obj && 'comment' in obj) {
    return {
      date: parseDate(obj.date),
      weather: parseWeather(obj.weather),
      visibility: parseVisibility(obj.visibility),
      comment: parseComment(obj.comment),
    };
  }

  throw new Error('Incorrect data: a field is missing');
};

export default toNewDiaryEntry;
