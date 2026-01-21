"use client"
import { HeaderVariant, FooterVariant, CardVariant, ButtonVariant } from "lumishade-ui"
import { Instagram, ChefHat, Phone, MapPinned, MoveRight } from "lucide-react";
import { 
  DashboardContainer,
  HeroSection,
  DashboardTitle,
  DashboardSubtitle, 
  FullWidthHeader,
  SectionHeaderContent,
  SectionTitle,
  SectionSubtitle,
  BestSellerContent,
  MenuGrid,
  CustomCardWrapper,
  } from "./style/styled";
import { useRouter, usePathname } from "next/navigation";

export default function Page() {
  const pathname = usePathname();
  const router = useRouter();

  const active = pathname.replace("/", "");

  const NavItems = [
    { id: "beranda", label: "Beranda", href: "/" },
    { id: "makanan", label: "Makanan", href: "/makanan" },
    { id: "minuman", label: "Minuman", href: "/minuman" },
    { id: "camilan", label: "Camilan", href: "/camilan" },
  ];

  return (
    <>
      <HeaderVariant
        variant="burger"
        theme="red"
        logo="SWNA"
        navItems={NavItems}
        showSearch={false}
        sidebarProps={{
          navItems: NavItems,
          activeItem: active,
          onSelect: (id) => {
            const target = NavItems.find(item => item.id === id);
            if (target) router.push(target.href);
          }
        }}
      />

      <DashboardContainer>
        <HeroSection>
          <DashboardTitle>
            SWNA MieTime
          </DashboardTitle>
          <DashboardSubtitle>
            Tempat menikmati mie dengan rasa yang konsisten dan pedas yang bisa kamu sesuaikan.
            Dari mie level favorit, seblak gurih, sampai seafood pedas dengan bumbu khas SWNA.
          </DashboardSubtitle>

          <ButtonVariant 
            variant="rotate" 
            theme="red" 
            label="Lihat Menu"
            onClick={() => router.push("/makanan")} 
          />
        </HeroSection>

        <FullWidthHeader>
          <SectionHeaderContent>
            <SectionTitle>
              <ChefHat size={40} />
              Menu Best Seller
            </SectionTitle>
            <SectionSubtitle>
              Kreasi mie terfavorit yang paling banyak dipesan pelanggan kami. 
              Setiap hidangan dibuat dengan bahan premium dan cita rasa otentik.
            </SectionSubtitle>
          </SectionHeaderContent>
        </FullWidthHeader>

        <BestSellerContent>
          <MenuGrid>
            <CustomCardWrapper>
              <CardVariant
                variant="float"
                theme="red"
                title="Mie Level"
                desc="Level 0–5 • Pedas bisa disesuaikan"
                image="/images/mie.jpeg"
                badge="Best Seller"
              />
            </CustomCardWrapper>

            <CustomCardWrapper>
              <CardVariant
                variant="float"
                theme="red"
                title="Seblak Original & Komplit"
                desc="Kerupuk, mie, telur, toping bebas request"
                image="/images/seblak.jpg"
                badge="Best Seller"
              />
            </CustomCardWrapper>

            <CustomCardWrapper>
              <CardVariant
                variant="float"
                theme="red"
                title="Seafood Pedas"
                desc="Udang, cumi, jamur enoki, saus pedas spesial"
                image="/images/seafood.jpeg"
                badge="Best Seller"
              />
            </CustomCardWrapper>
          </MenuGrid>
        </BestSellerContent>
      </DashboardContainer>

      <FooterVariant
        variant="wave"
        logo="SWNA"
        socials={[
          { name: "Instagram", href: "https://www.instagram.com/swna_mietime?igsh=MXMwYW5jdmVyc2g3NQ==", icon: <Instagram /> },
          { name: "Kontak", href: "https://wa.me/+6285157053441", icon: <Phone /> },
          { name: "Lokasi", href: "https://maps.app.goo.gl/GS5PaStPK7JMfLY6A", icon: <MapPinned /> },
        ]}
        copyText="© 2025 SWNA MieTime"
        theme="red"
      />
    </>
  );
}