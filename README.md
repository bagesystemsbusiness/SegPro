# SegPro Segurança — Website institucional

React + TypeScript + Tailwind CSS + Vite.

## Rodar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção (pasta dist/)
```

## Antes de publicar
Edite **src/config/siteConfig.ts**:
- `contact`: WhatsApp (`whatsappNumberE164`), e-mail, endereço, horário, mapa e redes sociais
- `integrations.formEndpoint`: endpoint do formulário (Formspree, n8n, API própria)
- `integrations.gaMeasurementId`: Google Analytics (opcional)
- `services`: confirme/desative categorias com `enabled: false`

## Imagens (public/images/)
Já incluídas: logo-escudo.png, logo-segpro.png, hero-blazer.jpg, polo-segpro.jpg, equipe-uniforme.jpg,
equipamentos.jpg, identidade-visual.jpg (e public/favicon.png). Para trocar por fotos reais, mantenha os mesmos nomes.
Se um arquivo faltar, o site mostra um quadro técnico no lugar.

## Pendências
- Confirmar o WhatsApp (53) 99974-1814 e preencher e-mail, endereço e horário.
- Várias imagens da frota/uniforme são mockups gerados por IA (placa e textos distorcidos); troque por fotos reais.
- Revisar a Política de Privacidade (texto-modelo) com o jurídico.
