import type * as React from 'react';

/** Ação clicável. Uma variante `primary` por contexto. */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Hierarquia visual. Padrão: `primary`. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** Altura: sm = 32px, md = 40px, lg = 48px. Padrão: `md`. */
  size?: 'sm' | 'md' | 'lg';
  /** Mostra um spinner, desabilita o botão e marca aria-busy. */
  loading?: boolean;
  /** Ocupa 100% da largura do contêiner. */
  fullWidth?: boolean;
  /** Ícone antes do texto (20px; 16px no tamanho sm). */
  iconStart?: React.ReactNode;
  /** Ícone depois do texto. */
  iconEnd?: React.ReactNode;
}
export declare function Button(props: ButtonProps): React.ReactElement;

/** Campo de texto com label, helper text e erro. */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Rótulo visível, ligado ao campo. Obrigatório na prática. */
  label?: React.ReactNode;
  /** Texto de ajuda abaixo do campo. */
  helperText?: React.ReactNode;
  /** Mensagem de erro. Quando presente, substitui o helperText e marca aria-invalid. */
  error?: React.ReactNode;
  /** Altura: sm = 32px, md = 40px, lg = 48px. Padrão: `md`. */
  size?: 'sm' | 'md' | 'lg';
}
export declare function Input(props: InputProps): React.ReactElement;

/** Contêiner que agrupa conteúdo relacionado. */
export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** `outlined` (borda) ou `elevated` (borda + sombra). Padrão: `outlined`. */
  variant?: 'outlined' | 'elevated';
  /** Título do card (estilo title-md). */
  title?: React.ReactNode;
  /** Linha de apoio abaixo do título. */
  subtitle?: React.ReactNode;
  /** Elemento no canto superior direito (menu, badge, link). */
  headerAction?: React.ReactNode;
  /** Botões no rodapé, alinhados à direita. */
  actions?: React.ReactNode;
}
export declare function Card(props: CardProps): React.ReactElement;

/** Rótulo curto de status ou categoria. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Cor com significado. Padrão: `neutral`. */
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** Mostra um ponto antes do texto (decorativo). */
  dot?: boolean;
}
export declare function Badge(props: BadgeProps): React.ReactElement;

/** Mensagem de feedback dentro da página. */
export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Tipo da mensagem. danger e warning usam role="alert"; info e success, role="status". Padrão: `info`. */
  tone?: 'info' | 'success' | 'warning' | 'danger';
  /** Título curto, até 6 palavras. */
  title?: React.ReactNode;
  /** Botões de ação abaixo do texto. */
  actions?: React.ReactNode;
  /** Quando informado, mostra o botão de fechar. */
  onClose?: () => void;
  /** aria-label do botão de fechar. Padrão: "Fechar". */
  closeLabel?: string;
}
export declare function Alert(props: AlertProps): React.ReactElement;

declare global {
  interface Window {
    DS: { Button: typeof Button; Input: typeof Input; Card: typeof Card; Badge: typeof Badge; Alert: typeof Alert };
  }
}
