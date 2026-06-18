"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, Loader2, Send } from "lucide-react";
import { cn } from "@/utils/cn";
import { countries, specializationOptions } from "@/utils/data";

const schema = z.object({
  name: z.string().min(2, "Ingresa tu nombre completo"),
  email: z.string().email("Email inválido"),
  whatsapp: z.string().min(7, "Número de WhatsApp inválido"),
  country: z.string().min(1, "Selecciona tu país"),
  specialization: z.string().min(1, "Selecciona una especialización"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Lead submitted:", data);
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h3 className="text-2xl font-extrabold text-gray-900 mb-3">
          ¡Listo! Te contactamos en menos de 24 horas
        </h3>
        <p className="text-gray-600 max-w-sm">
          Un especialista de EDULEAD HUB te enviará toda la información sobre
          el programa que te interesa por WhatsApp y email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Nombre completo" error={errors.name?.message}>
          <input
            {...register("name")}
            placeholder="Dr. Juan Pérez"
            className={inputCls(!!errors.name)}
          />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input
            {...register("email")}
            type="email"
            placeholder="juan@ejemplo.com"
            className={inputCls(!!errors.email)}
          />
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="WhatsApp" error={errors.whatsapp?.message}>
          <input
            {...register("whatsapp")}
            placeholder="+51 999 000 111"
            className={inputCls(!!errors.whatsapp)}
          />
        </Field>
        <Field label="País" error={errors.country?.message}>
          <select {...register("country")} className={inputCls(!!errors.country)}>
            <option value="">Selecciona tu país...</option>
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Especialización de interés" error={errors.specialization?.message}>
        <select
          {...register("specialization")}
          className={inputCls(!!errors.specialization)}
        >
          <option value="">Selecciona una especialización...</option>
          {specializationOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </Field>

      <Field label="Mensaje (opcional)" error={undefined}>
        <textarea
          {...register("message")}
          rows={3}
          placeholder="¿Alguna pregunta adicional o algo que quieras contarnos?"
          className={inputCls(false) + " resize-none"}
        />
      </Field>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-70 text-white font-bold py-4 rounded-xl transition-colors text-base"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send size={18} />
            Quiero recibir información
          </>
        )}
      </button>

      <p className="text-center text-xs text-gray-500 mt-2">
        Sin spam. Solo te contactamos para darte información sobre los programas.{" "}
        <a href="#" className="underline hover:text-gray-700">
          Política de privacidad
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

function inputCls(hasError: boolean) {
  return cn(
    "w-full px-4 py-3 rounded-xl border text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors",
    hasError
      ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
      : "border-gray-200 bg-gray-50 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:bg-white"
  );
}
