"use client";

import { HeaderVariant, FooterVariant, CardVariant } from "lumishade-ui";
import styled from "styled-components";
import { Instagram, Phone, MapPinned } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

const Main = styled.div`
background: #FAFAFA;
`;

const PageContainer = styled.div`
    padding: 48px 24px;
    max-width: 1200px;
    margin: 0 auto;
`;

const Section = styled.section`
  margin-bottom: 64px;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: #8b1e1e;
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  row-gap: 24px;
`;

export default function MakananPage() {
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
    <Main>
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

      <PageContainer>
        <Section>
          <SectionTitle>🍜 Mie Level</SectionTitle>
          <MenuGrid>
            <CardVariant
              variant="interactive"
              theme="red"
              title="Mie Level Kecap"
              desc="Rp. 10.000 – Rp. 15.000"
              image="/images/mie.jpeg"
              extra="Mie pedas dengan kecap. Level 0–5. Toping tambahan: beef, telur, sosis merah."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Mie Level Tanpa Kecap"
              desc="Rp. 10.000 – Rp. 15.000"
              image="/images/mie-gurih.jpg"
              extra="Mie pedas gurih tanpa kecap. Bisa pilih level & toping tamabahan."
            />
          </MenuGrid>
        </Section>

        <Section>
          <SectionTitle>🔥 Seblak</SectionTitle>
          <MenuGrid>
            <CardVariant
              variant="interactive"
              theme="red"
              title="Seblak Original"
              desc="Rp. 10.000"
              image="/images/seblak-ori.jpg"
              extra="Seblak dengan isian kerupuk, makaroni, mie, telur, dan sayur."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Seblak Komplit"
              desc="Rp. 15.000"
              image="/images/seblak.jpg"
              extra="Seblak isian lengkap bebas pilih 2 toping."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Seblak Ceker"
              desc="Rp. 15.000"
              image="/images/seblak-ceker.jpg"
              extra="Seblak dengan toping tambahan ceker empuk."
            />
          </MenuGrid>
        </Section>
      </PageContainer>

      <FooterVariant
        variant="wave"
        theme="red"
        logo="SWNA"
        socials={[
          { name: "Instagram", href: "https://www.instagram.com/swna_mietime?igsh=MXMwYW5jdmVyc2g3NQ==", icon: <Instagram /> },
          { name: "Kontak", href: "https://wa.me/+6285157053441", icon: <Phone /> },
          { name: "Lokasi", href: "https://maps.app.goo.gl/GS5PaStPK7JMfLY6A", icon: <MapPinned /> },
        ]}
        copyText="© 2025 SWNA MieTime"
      />
    </Main>
  );
}
