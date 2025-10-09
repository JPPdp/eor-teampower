export type Locale = 'en' | 'es' | 'fil';

export const dictionaries: Record<Locale, Record<string, string>> = {
  en: {
    appTitle: 'EOR System',
    register: 'Register',
    login: 'Login',
  },
  es: {
    appTitle: 'Sistema EOR',
    register: 'Registrarse',
    login: 'Iniciar sesión',
  },
  fil: {
    appTitle: 'Sistema ng EOR',
    register: 'Magrehistro',
    login: 'Mag-login',
  },
};
