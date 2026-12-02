import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Política de Privacidade"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#071A35]/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center bg-[#071A35] text-white hover:bg-[#1677D2]"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 className="font-display text-xl font-extrabold uppercase text-[#071A35]">Política de Privacidade</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#171B22]/85">
          <p>
            Os dados informados no formulário de contato (nome, empresa, telefone, e-mail e mensagem) são
            utilizados exclusivamente para responder à sua solicitação de orçamento e para o contato comercial
            da SegPro Segurança.
          </p>
          <p>
            Não comercializamos seus dados. Você pode solicitar a correção ou exclusão das suas informações a
            qualquer momento pelos canais de contato do site, conforme a Lei Geral de Proteção de Dados (LGPD).
          </p>
          <p className="border-l-2 border-[#1677D2] bg-[#F5F7FA] p-3 text-xs">
            Texto-modelo: revise com a equipe jurídica da empresa e inclua razão social, CNPJ e o encarregado
            de dados (DPO) antes de publicar.
          </p>
        </div>
      </div>
    </div>
  );
};
