import Logo from "@/components/Logo";
import SiteNav from "@/components/SiteNav";

/** One white navigation bar that stays at the top while the page scrolls. */
export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      <div className="relative border-b border-line-nav bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="page-container flex h-16 items-center justify-between md:h-20">
          <Logo imageClassName="h-auto w-[180px] md:w-[210px] xl:w-[230px]" />
          <SiteNav />
        </div>
      </div>
    </header>
  );
}
