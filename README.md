# 📱 Aplicación móvil para organización de tareas en personas con TEA

Aplicación desarrollada con **Expo Go** (React Native) orientada a personas con **Trastorno del Espectro Autista (TEA)**.
Su objetivo es **ayudar a organizar y cumplir las tareas diarias**, brindando una **estructura visual del tiempo y los pasos de las actividades**, lo que mejora la comprensión del entorno y favorece la autonomía.

---

## 👥 Roles en la aplicación
- **Paciente**: Usuario principal de la aplicación, quien realiza las tareas diarias.
- **Terapeuta**: Profesional que define y supervisa las actividades.  
- **Cuidador**: Persona encargada del acompañamiento y apoyo del paciente.

---

## ✨ Características principales
- Estructuración visual de tareas y rutinas.  
- Organización del tiempo mediante secuencias gráficas.  
- Sistema de seguimiento por parte de terapeutas y cuidadores.  
- Interfaz simple, accesible y amigable para el usuario.  

---

## 🚀 Tecnologías utilizadas
- [Expo Go](https://expo.dev/) – Plataforma para desarrollo con React Native.
- [React Native](https://reactnative.dev/) – Framework para aplicaciones móviles multiplataforma.
- [Firebase](https://firebase.google.com/) – Autenticación y base de datos en la nube (Auth + Firestore).

---

## ⚙️ Instalación y ejecución

Clonar el repositorio e instalar dependencias:

```bash
git clone https://github.com/LeonelFiomelo/organiza-tea.git
cd organiza-tea
npm install
```

Ejecutar con Expo:

```bash
npx expo start
```

Escanear el **QR** desde la app Expo Go en el dispositivo móvil para probar la aplicación.

---

## 🔑 Configuración de Firebase
Esta aplicación utiliza Firebase para autenticación y base de datos (Firestore).
1. Crear proyecto en Firebase
	1. Ingresar a Firebase Console.
	2. Crear un nuevo proyecto.
	3. Activar Authentication (Email/Password o el método que desees).
	4. Activar Cloud Firestore Database.
	5. Copiar las credenciales de la app web (firebaseConfig).

2. Configuración en el proyecto
En la carpeta ```src/config```, crear el archivo: ```firebase.js```

```javascript
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```