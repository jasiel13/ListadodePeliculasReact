import * as Yup from 'yup';

declare module 'yup' {
  interface StringSchema {
    primeraLetraMayuscula(): Yup.StringSchema;
  }
}

// Implementación real del método
Yup.addMethod(Yup.string, 'primeraLetraMayuscula', function() {
  return this.transform((value: string | undefined) => {
    if (!value) return value;
    return value.charAt(0).toUpperCase() + value.slice(1);
  });
});