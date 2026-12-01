# Bíblia Harpa Offline 📖🎵

App Android e PWA com a **Bíblia Sagrada** (4 versões) e a **Harpa Cristã** (640 hinos com áudio), completamente offline após o primeiro acesso.

---

## ✨ Funcionalidades

- **4 versões da Bíblia:** JFA, KJF, NTLH, NVI — com seletor dinâmico
- **Harpa Cristã** com áudio (serviço em foreground — toca com tela apagada)
- **TTS nativo Android** (voz natural, não para na tela apagada)
- Destaques em 10 cores, anotações, favoritos, histórico de leitura
- Comparar versões do mesmo versículo lado a lado
- Compartilhar versículo como texto ou imagem (efeito papiro)
- Busca em todo o AT, NT ou livro atual
- Plano de leitura anual (365 dias)
- Versículo do dia
- Tema claro/escuro, fonte e espaçamento ajustáveis
- Cor da status bar personalizável (10 opções)
- **Totalmente offline** — dados embutidos no APK

---

## 🏗️ Estrutura do Projeto

```
www/                        ← assets web (servidos pelo Capacitor)
├── index.html              ← app completo (HTML/CSS/JS)
├── bible-versions-FINAL-v2.js
├── Harpa_data.js
├── Biblia_data_JFA.js
├── Biblia_data_KJF.js
├── Biblia_data_NTLH.js
├── Biblia_data_NVI.js
├── back-navigation.js
└── sw.js                   ← Service Worker (cache offline)

patches/                    ← código nativo injetado no build
├── MainActivity.java       ← TTS nativo + FileProvider + WakeLock
├── AudioForegroundService.java  ← áudio em background
└── patch_manifest.py       ← adiciona permissões ao AndroidManifest

.github/workflows/
└── build.yml               ← CI/CD: gera APK debug, APK release e AAB
```

---

## 🚀 Build Automático (GitHub Actions)

O build roda automaticamente a cada push em `main`. Ele gera três artefatos disponíveis na aba **Actions** do repositório (retidos por 30 dias):

| Artefato | Uso |
|---|---|
| `BibliaHarpa-APK-Debug` | Testes internos |
| `BibliaHarpa-APK-Release` | Distribuição direta (.apk assinado) |
| `BibliaHarpa-AAB` | Envio ao Google Play Store |

### Secrets necessários no repositório

Configure em **Settings → Secrets and variables → Actions**:

| Secret | Descrição |
|---|---|
| `KEYSTORE_BASE64` | Keystore `.p12` codificada em Base64 |
| `KEY_ALIAS` | Alias da chave na keystore |
| `KEY_PASSWORD` | Senha da chave |
| `STORE_PASSWORD` | Senha da keystore |

Para gerar o Base64 da keystore: `base64 -w 0 release.p12`

### Ícone do app

Coloque um arquivo `icon.png` (1024×1024 px, fundo sólido) na **raiz** do repositório. O build usa `@capacitor/assets` para gerar automaticamente todos os tamanhos Android.

---

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Sincronizar assets para o Android
npx cap sync android

# Abrir no Android Studio
npx cap open android
```

---

## 📦 Dependências

| Pacote | Versão |
|---|---|
| `@capacitor/core` | 5.x |
| `@capacitor/android` | 5.x |
| `@capacitor/cli` | 5.x |
| `@capacitor/assets` | 3.x |

---

## 📄 Licença

Uso pessoal e ministerial. Os textos bíblicos seguem os direitos de cada versão.
