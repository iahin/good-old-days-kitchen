"use client";
import Link from "next/link";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { OfficeIcon } from "./admin/OfficeIcon";
import { useLanguage } from "@/lib/i18n";
export function PaymentHeader({ tracking }: { tracking: string }) {
  const { t } = useLanguage();
  return (
    <header className="payment-header">
      <div>
        <Logo />
        <nav>
          <LanguageSwitcher />
          <Link href={tracking}>
            {t.payment.openOrder}
            <OfficeIcon name="external" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
