# 📱 QRCodeGenerator

Aplicativo **mobile** para gerar **QR Codes** em tempo real, construído com **React Native** e **TypeScript**.

Digite um texto ou link e veja o QR Code sendo gerado instantaneamente na tela. Interface limpa, moderna e com suporte a **tema claro e escuro**, acompanhando automaticamente a preferência do sistema.

---

## ✨ Funcionalidades

- ⚡ **Geração em tempo real** — o QR Code é renderizado a cada tecla digitada
- 🔗 Suporte a **texto e links** (URLs, Wi-Fi, e-mail, etc.)
- 🌙 **Tema claro/escuro** automático via `useColorScheme()`
- ✂️ Botão para **limpar o campo** rapidamente
- 📐 Layout responsivo que se adapta a diferentes tamanhos de tela
- 🧼 Componentes com suporte a *safe area* (notch e gestos)

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| [React Native](https://reactnative.dev) | 0.86.2 | Framework principal |
| [React](https://react.dev) | 19.2.3 | Biblioteca de UI |
| [TypeScript](https://www.typescriptlang.org) | ^5.8.3 | Tipagem estática |
| [react-native-qrcode-svg](https://github.com/awesomejerry/react-native-qrcode-svg) | ^6.3.21 | Geração do QR Code |
| [react-native-svg](https://github.com/software-mansion/react-native-svg) | ^15.15.5 | Renderização vetorial do QR |
| [react-native-safe-area-context](https://github.com/th3rdwave/react-native-safe-area-context) | ^5.5.2 | Áreas seguras |
| [Jest](https://jestjs.io) | ^29.6.3 | Testes unitários |

---

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado na sua máquina:

- **Node.js** versão `>= 22.11.0`
- **npm** ou **Yarn** (gerenciador de pacotes)
- Um ambiente de desenvolvimento para **Android** e/ou **iOS**:
  - **Android**: [Android Studio](https://developer.android.com/studio) com um emulador configurado (ou um dispositivo físico com depuração USB habilitada)
  - **iOS** (apenas macOS): **Xcode** com um simulador configurado
- **CocoaPods** (apenas iOS) — para gerenciar as dependências nativas

> Siga o guia oficial [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) do React Native para configurar seu ambiente corretamente.

---

## 🚀 Como rodar o projeto

### 1. Clone o repositório

```sh
<<<<<<< HEAD
git clone https://github.com/seu-usuario/QRCodeGenerator.git
=======
git clone https://github.com/Am4raIl/QRCodeGenerator.git
>>>>>>> 179321ebedb4125409b9021f3b50a83f4438b64e
cd QRCodeGenerator
```

### 2. Instale as dependências

```sh
npm install
```

> Se preferir usar **Yarn**: `yarn install`

### 3. Inicie o Metro

O [Metro](https://facebook.github.io/metro/) é o *bundler* JavaScript do React Native:

```sh
npm start
```

> Opcional: `npm start -- --reset-cache` caso enfrente problemas de cache.

### 4. Rode o aplicativo

Abra **outro terminal** na raiz do projeto e escolha a plataforma:

#### Android

```sh
npm run android
```

#### iOS (apenas macOS)

```sh
npm run ios
```

Na primeira vez que rodar no iOS, instale também as dependências nativas:

```sh
bundle install       # instala o CocoaPods (via Ruby)
bundle exec pod install   # instala as pods do projeto
```

> Você também pode compilar e executar direto pelo **Android Studio** ou **Xcode**.

---

## 🧱 Estrutura do projeto

```
QRCodeGenerator/
├── android/                 # Código nativo Android
├── ios/                     # Código nativo iOS
├── __tests__/               # Testes unitários
│   └── App.test.tsx         # Teste de renderização do App
├── App.tsx                  # Componente principal do aplicativo
├── index.js                 # Ponto de entrada da aplicação
├── jest.config.js           # Configuração do Jest
├── jest.setup.js            # Setup dos testes
├── package.json             # Dependências e scripts
├── tsconfig.json            # Configuração do TypeScript
├── .eslintrc.js             # Configuração do ESLint
├── .prettierrc.js           # Configuração do Prettier
└── app.json                 # Metadados do aplicativo
```

### Principais arquivos

| Arquivo | Descrição |
|---------|-----------|
| `App.tsx` | Toda a lógica e interface do app: campo de texto, geração do QR e tema |
| `__tests__/App.test.tsx` | Teste que garante que o app renderiza corretamente |
| `android/` | Configuração nativa para Android (Gradle, manifest, etc.) |
| `ios/` | Configuração nativa para iOS (Xcode, Info.plist, etc.) |

---

## 📜 Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia o servidor Metro |
| `npm run android` | Compila e executa no Android |
| `npm run ios` | Compila e executa no iOS |
| `npm test` | Executa os testes com Jest |
| `npm run lint` | Executa o ESLint no projeto |

---

<<<<<<< HEAD
## 🧪 Testes

O projeto usa [Jest](https://jestjs.io) junto com o preset oficial do React Native.

Para rodar os testes:

```sh
npm test
```

Para rodar com observação contínua de mudanças:

```sh
npm test -- --watch
```

---
=======
>>>>>>> 179321ebedb4125409b9021f3b50a83f4438b64e

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo `LICENSE` para mais detalhes.

---

<p align="center">
<<<<<<< HEAD
  Desenvolvido com 💜 usando React Native
=======
  Desenvolvido por Felipe usando React Native
>>>>>>> 179321ebedb4125409b9021f3b50a83f4438b64e
</p>
