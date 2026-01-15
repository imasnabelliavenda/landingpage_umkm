"use client";

import { HeaderVariant, FooterVariant, CardVariant } from "lumishade-ui";
import styled from "styled-components";
import { Instagram, Phone, MapPinned } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

const Main = styled.div`
  background: #fafafa;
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
            const target = NavItems.find((item) => item.id === id);
            if (target) router.push(target.href);
          },
        }}
      />

      <PageContainer>
        <Section>
          <SectionTitle>🦐 Seafood & Camilan</SectionTitle>

          <MenuGrid>
            <CardVariant
              variant="interactive"
              theme="red"
              title="Seafood Pedas"
              desc="Rp. 10.000"
              image="/images/seafood.jpeg"
              extra="Bakso ikan mix dimasak dengan saus pedas khas SWNA, dilengkapi jamur enoki dan mie."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Udang Rambutan"
              desc="Rp. 10.000"
              image="/images/udang-rambutan.jpg"
              extra="Udang crispy dengan balutan mie kering yang renyah di luar, lembut di dalam."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Udang Keju"
              desc="Rp. 10.000"
              image="/images/udang-keju.jpg"
              extra="Udang goreng isi keju lumer, gurih dan creamy. Favorit semua umur."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Pangsit Ayam Goreng"
              desc="Rp. 10.000"
              image="/images/pangsit.jpg"
              extra="Pangsit ayam goreng renyah, disajikan dengan saus sambal atau saus manis."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Jamur Crispy"
              desc="Rp. 10.000"
              image="/images/jamur-crispy.jpg"
              extra="Jamur goreng tepung yang gurih dan renyah, cocok buat camilan santai."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Sosis Bakar"
              desc="Rp. 10.000"
              image="/images/sosis.jpg"
              extra="Sosis bakar dengan olesan saus manis pedas, sederhana tapi nagih."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Kentang Goreng"
              desc="Rp. 7.000"
              image="/images/kentang-goreng.jpg"
              extra="Kentang goreng renyah dengan taburan bumbu gurih, cocok dimakan rame-rame."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Cireng Ayam Suwir Pedas"
              desc="Rp. 11.000"
              image="/images/cireng-ayam.jpg"
              extra="Cireng kenyal berisi ayam suwir pedas, gurih dan pedasnya pas."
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
