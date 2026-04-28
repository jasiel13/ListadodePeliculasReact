
// Declaraciones para archivos CSS
declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module 'bootstrap/dist/css/bootstrap.css';
declare module 'leaflet/dist/leaflet.css';
declare module '*.scss';
declare module '*.sass';
declare module '*.less';

