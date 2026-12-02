import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';

interface ContactProps {
  preselectedService: string;
}

interface FormState {
  nome: string;
  empresa: string;
  telefone: string;
  email: string;
  servico: string;
  mensagem: string;
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

const labelClass = 'block font-display text-xs font-bold uppercase tracking-wider text-[#071A35] mb-2';
const inputClass =
  'w-full border border-[#AEB7C2] bg-white px-4 py-3 text-sm text-[#171B22] focus:border-[#1677D2] focus:outline-none';

export const Contact: React.FC<ContactProps> = ({ preselectedService }) => {
  const activeServices = siteConfig.services.filter((s) => s.enabled);
  const emptyForm: FormState = {
    nome: '',
    empresa: '',
    telefone: '',
    email: '',
    servico: activeServices[0]?.title ?? '',
    mensagem: '',
  };

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    if (preselectedService) setForm((prev) => ({ ...prev, servico: preselectedService }));
  }, [preselectedService]);

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (form.nome.trim().length < 2) e.nome = 'Informe seu nome completo.';
    if (form.telefone.replace(/\D/g, '').length < 10) e.telefone = 'Informe um telefone válido com DDD.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Informe um e-mail válido.';
    if (form.mensagem.trim().length < 10) e.mensagem = 'Descreva brevemente sua necessidade (mínimo 10 caracteres).';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    const endpoint = siteConfig.integrations.formEndpoint.trim();
    if (!endpoint) {
      setStatus('error');
      setFeedbackMsg(
        'Destino de envio ainda não configurado. Preencha "integrations.formEndpoint" em src/config/siteConfig.ts para ativar o envio real.'
      );
      return;
    }

    try {
      setStatus('submitting');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...form,
          origem: 'Website SegPro Segurança',
          enviadoEm: new Date().toISOString(),
        }),
      });
      if (!response.ok) throw new Error('Falha no envio');

      setStatus('success');
      setFeedbackMsg('Solicitação enviada com sucesso. Nossa equipe comercial retornará em breve.');
      trackEvent('generate_lead', { service: form.servico });
      setForm(emptyForm);
    } catch {
      setStatus('error');
      setFeedbackMsg('Não foi possível concluir o envio no momento. Tente novamente ou utilize o WhatsApp comercial.');
    }
  };

  const whatsappUrl = getWhatsAppUrl();
  const { contact } = siteConfig;

  return (
    <section id="contato" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-[#1677D2]" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#0755A6]">
              Atendimento Comercial
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#071A35]">
            Solicite um Orçamento
          </h2>
          <p className="mt-3 text-base text-[#171B22]/75">
            Preencha os dados abaixo para falar com a equipe da SegPro Segurança.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 bg-[#F5F7FA] p-6 sm:p-10 border border-[#AEB7C2]/40">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="nome" className={labelClass}>Nome *</label>
                  <input id="nome" type="text" value={form.nome} placeholder="Seu nome completo"
                    onChange={(e) => setForm({ ...form, nome: e.target.value })} className={inputClass} />
                  {errors.nome && <p className="mt-1 text-xs text-red-600">{errors.nome}</p>}
                </div>
                <div>
                  <label htmlFor="empresa" className={labelClass}>Empresa</label>
                  <input id="empresa" type="text" value={form.empresa} placeholder="Nome da empresa (opcional)"
                    onChange={(e) => setForm({ ...form, empresa: e.target.value })} className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="telefone" className={labelClass}>Telefone / WhatsApp *</label>
                  <input id="telefone" type="tel" value={form.telefone} placeholder="(00) 00000-0000"
                    onChange={(e) => setForm({ ...form, telefone: formatPhone(e.target.value) })} className={inputClass} />
                  {errors.telefone && <p className="mt-1 text-xs text-red-600">{errors.telefone}</p>}
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>E-mail *</label>
                  <input id="email" type="email" value={form.email} placeholder="contato@empresa.com.br"
                    onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="servico" className={labelClass}>Tipo de Serviço Desejado</label>
                <select id="servico" value={form.servico}
                  onChange={(e) => setForm({ ...form, servico: e.target.value })} className={inputClass}>
                  {activeServices.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="mensagem" className={labelClass}>Descreva sua necessidade *</label>
                <textarea id="mensagem" rows={4} value={form.mensagem}
                  placeholder="Informe detalhes do local, objetivo, horários ou dúvidas..."
                  onChange={(e) => setForm({ ...form, mensagem: e.target.value })} className={inputClass} />
                {errors.mensagem && <p className="mt-1 text-xs text-red-600">{errors.mensagem}</p>}
              </div>

              {status === 'success' && (
                <div role="status" className="flex items-start gap-3 bg-emerald-50 border border-emerald-300 p-4 text-sm text-emerald-900">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  <span>{feedbackMsg}</span>
                </div>
              )}
              {status === 'error' && (
                <div role="alert" className="flex items-start gap-3 bg-amber-50 border border-amber-300 p-4 text-sm text-amber-900">
                  <AlertCircle className="h-5 w-5 shrink-0 text-amber-600" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#071A35] px-8 py-4 font-display text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[#1677D2] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'Enviando...' : 'Enviar Solicitação'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#071A35] p-8 text-white space-y-6">
              <h3 className="font-display text-lg font-bold uppercase tracking-wider">Canais de Contato</h3>

              <div className="flex items-start gap-4">
                <MessageSquare className="h-5 w-5 shrink-0 text-[#1677D2] mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#AEB7C2]">WhatsApp</p>
                  {whatsappUrl ? (
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                      onClick={() => trackEvent('cta_whatsapp_click', { section: 'contact' })}
                      className="text-sm text-white hover:text-[#1677D2]">{contact.whatsappDisplay}</a>
                  ) : (
                    <p className="text-sm text-white">{contact.whatsappDisplay}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 shrink-0 text-[#1677D2] mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#AEB7C2]">E-mail</p>
                  {contact.email.startsWith('[') ? (
                    <p className="text-sm text-white">{contact.email}</p>
                  ) : (
                    <a href={`mailto:${contact.email}`} className="text-sm text-white hover:text-[#1677D2]">{contact.email}</a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-[#1677D2] mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#AEB7C2]">Endereço</p>
                  <p className="text-sm text-white">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 shrink-0 text-[#1677D2] mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#AEB7C2]">Atendimento</p>
                  <p className="text-sm text-white">{contact.businessHours}</p>
                </div>
              </div>
            </div>

            <div className="relative min-h-[240px] flex-1 overflow-hidden border border-[#AEB7C2]/40 bg-[#F5F7FA]">
              {contact.mapEmbedUrl ? (
                <iframe
                  title="Localização da SegPro Segurança"
                  src={contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#171B22]/60">
                  <MapPin className="h-8 w-8 text-[#1677D2] mb-2" />
                  <p className="text-xs uppercase tracking-widest">Mapa será exibido após configurar mapEmbedUrl</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
