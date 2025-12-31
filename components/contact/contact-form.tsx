"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitContactForm } from "@/lib/actions/contact";
import { Loader2, Send } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

function SubmitButton ()
{
    const { pending } = useFormStatus();
    return (
        <button
            type="submit"
            disabled={ pending }
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-soft-lg hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
        >
            { pending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 ml-1" /> }
            { pending ? "در حال ارسال..." : "ارسال پیام" }
        </button>
    );
}

export default function ContactForm ()
{
    const [ state, formAction ] = useFormState( submitContactForm, { success: false, message: "" } );
    const formRef = useRef<HTMLFormElement>( null );

    useEffect( () =>
    {
        if ( state.success && formRef.current )
        {
            formRef.current.reset();
        }
    }, [ state.success ] );

    return (
        <form ref={ formRef } action={ formAction } className="space-y-6">
            { state.message && (
                <div className={ cn(
                    "p-4 rounded-xl text-sm font-medium",
                    state.success ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-red-50 text-red-700 border border-red-100"
                ) }>
                    { state.message }
                </div>
            ) }

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="fullName" className="text-sm font-medium text-foreground">
                        نام و نام خانوادگی <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        className="w-full rounded-xl border border-border bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="مثلاً: علی محمدی"
                    />
                    { state.errors?.fullName && (
                        <p className="text-xs text-red-500">{ state.errors.fullName[ 0 ] }</p>
                    ) }
                </div>

                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                        ایمیل <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        dir="ltr"
                        className="w-full rounded-xl border border-border bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-left"
                        placeholder="name@company.com"
                    />
                    { state.errors?.email && (
                        <p className="text-xs text-red-500">{ state.errors.email[ 0 ] }</p>
                    ) }
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    شماره تماس (اختیاری)
                </label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    className="w-full rounded-xl border border-border bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-left"
                    placeholder="0912..."
                />
                { state.errors?.phone && (
                    <p className="text-xs text-red-500">{ state.errors.phone[ 0 ] }</p>
                ) }
            </div>

            <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-foreground">
                    موضوع پیام <span className="text-red-500">*</span>
                </label>
                <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="w-full rounded-xl border border-border bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="مثلاً: درخواست همکاری تجاری"
                />
                { state.errors?.subject && (
                    <p className="text-xs text-red-500">{ state.errors.subject[ 0 ] }</p>
                ) }
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                    متن پیام <span className="text-red-500">*</span>
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={ 5 }
                    className="w-full rounded-xl border border-border bg-slate-50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="جزئیات درخواست خود را بنویسید..."
                />
                { state.errors?.message && (
                    <p className="text-xs text-red-500">{ state.errors.message[ 0 ] }</p>
                ) }
            </div>

            <SubmitButton />
        </form>
    );
}