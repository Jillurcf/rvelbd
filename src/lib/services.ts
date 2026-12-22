import {
  ArrowUpDown,
  BatteryCharging,
  Cable,
  CircuitBoard,
  Droplets,
  Factory,
  Flame,
  Gauge,
  Hammer,
  Layers,
  Sun,
  Trees,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { powerSupplyTitles, serviceTitles } from "@/lib/service-options";

export type ServiceGroupId = "gas" | "infrastructure" | "power" | "safety";

export type ServiceBase = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: { src: string; alt: string };
  included: string[];
  whyChoose: string[];
};

/** A service that lives under a parent service, e.g. Lift under RVEL Power Supply. */
export type ChildService = ServiceBase & {
  parentSlug: string;
};

/** A top-level service. Nested services belong in `children`, never in this list. */
export type Service = ServiceBase & {
  group: ServiceGroupId;
  children?: ChildService[];
};

export const serviceGroups: {
  id: ServiceGroupId;
  title: string;
  intro: string;
}[] = [
  {
    id: "gas",
    title: "LPG & Gas Solutions",
    intro:
      "Industrial supply and system solutions for LPG and SNG applications, delivered with attention to safety and operational requirements.",
  },
  {
    id: "infrastructure",
    title: "Installation & Infrastructure",
    intro:
      "Professional installation and infrastructure support for industrial and commercial projects.",
  },
  {
    id: "power",
    title: "Power & Energy",
    intro:
      "Power and energy solutions spanning lift, generator, substation, and transformer support for reliable operations.",
  },
  {
    id: "safety",
    title: "Systems & Safety",
    intro:
      "Engineered systems for solar energy, fire safety, and water treatment applications.",
  },
];

export const services: Service[] = [
  {
    slug: "lpg-reticulation",
    title: serviceTitles.lpgReticulation,
    short:
      "Design coordination and supply support for LPG reticulation systems for commercial and industrial facilities.",
    description:
      "Raj Volt Energy Limited provides LPG reticulation solutions that support safe and efficient gas distribution across facilities. Our team assists with system planning, material coordination, and installation support in line with project requirements and applicable standards.",
    icon: Gauge,
    group: "gas",
    image: {
      src: "/images/Services/lpg-reticulation.webp",
      alt: "Industrial LPG reticulation piping and gas distribution network",
    },
    included: [
      "System planning and coordination support",
      "Supply of reticulation-related components and materials",
      "Installation support and site coordination",
      "Testing and commissioning support as required by project scope",
    ],
    whyChoose: [
      "Practical support for industrial and commercial LPG distribution needs.",
      "Coordinated delivery of supply and installation services.",
      "Focus on safety, compliance awareness, and reliable execution.",
    ],
  },
  {
    slug: "lpg-supply",
    title: serviceTitles.lpgSupply,
    short:
      "Reliable LPG supply solutions for industrial and commercial operations with coordinated delivery support.",
    description:
      "We support clients with LPG supply services tailored to operational demand. Raj Volt Energy Limited works with project and facility teams to align supply planning, logistics coordination, and continuity of service.",
    icon: Droplets,
    group: "gas",
    image: {
      src: "/images/Services/lpg-supply.webp",
      alt: "LPG storage tanks and gas supply infrastructure",
    },
    included: [
      "Supply coordination for industrial and commercial requirements",
      "Support for scheduled and project-based demand",
      "Coordination with site and operations teams",
      "Documentation and delivery support aligned to scope",
    ],
    whyChoose: [
      "Supply support aligned to operational requirements.",
      "Clear coordination from planning through delivery.",
      "Service approach focused on consistency and accountability.",
    ],
  },
  {
    slug: "sng-supply-manufacturing",
    title: serviceTitles.sngSupplyManufacturing,
    short:
      "Supply and manufacturing support for SNG-related requirements for industrial and infrastructure projects.",
    description:
      "Raj Volt Energy Limited provides SNG supply and manufacturing support for clients requiring dependable sourcing and coordinated project delivery. Services are structured to support technical specifications, project timelines, and site needs.",
    icon: Factory,
    group: "gas",
    image: {
      src: "/images/Services/sng-supply-manufacturing.webp",
      alt: "Industrial manufacturing and SNG supply operations",
    },
    included: [
      "Sourcing and supply coordination",
      "Manufacturing support aligned to project requirements",
      "Quality-focused handling and delivery coordination",
      "Technical coordination with client and project teams",
    ],
    whyChoose: [
      "Support for project-specific SNG requirements.",
      "Coordinated supply and manufacturing workflows.",
      "Professional service for industrial clients.",
    ],
  },
  {
    slug: "installation",
    title: serviceTitles.installation,
    short:
      "Installation services for mechanical, electrical, and infrastructure systems delivered by experienced technical teams.",
    description:
      "Our installation services cover a range of industrial and commercial systems. Raj Volt Energy Limited supports clients with installation planning, execution, and site coordination to help projects move forward efficiently and safely.",
    icon: Hammer,
    group: "infrastructure",
    image: {
      src: "/images/Services/installation.webp",
      alt: "Engineers installing mechanical and industrial systems",
    },
    included: [
      "Installation of approved systems and equipment",
      "Site coordination and methodical execution",
      "Integration support with existing infrastructure",
      "Handover support aligned to project scope",
    ],
    whyChoose: [
      "Experienced teams for technical installations.",
      "Clear coordination and project communication.",
      "Execution aligned to safety and quality requirements.",
    ],
  },
  {
    slug: "rvel-polycarbonate",
    title: serviceTitles.polycarbonate,
    short:
      "Supply and installation support for polycarbonate solutions used in industrial and commercial applications.",
    description:
      "Raj Volt Energy Limited supplies and supports polycarbonate solutions for applications where durability, visibility, and practical protection are required. We assist with material selection guidance, supply coordination, and installation support based on project needs.",
    icon: Layers,
    group: "infrastructure",
    image: {
      src: "/images/Services/rvel-polycarbonate.webp",
      alt: "Translucent polycarbonate roofing panels on an industrial structure",
    },
    included: [
      "Supply coordination for polycarbonate materials",
      "Support for application-based selection",
      "Installation coordination and site support",
      "Project-based delivery aligned to specifications",
    ],
    whyChoose: [
      "Practical support for industrial and commercial use cases.",
      "Coordinated supply and installation services.",
      "Solutions aligned to project requirements.",
    ],
  },
  {
    slug: "rvel-power-supply",
    title: serviceTitles.powerSupply,
    short:
      "Integrated power supply solutions covering lift, generator, substation, and transformer requirements.",
    description:
      "RVEL Power Supply brings together our power and energy capabilities for commercial and industrial facilities. The service covers lift, generator, substation, and transformer requirements, with coordinated supply planning, installation support, and integration with existing site systems.",
    icon: BatteryCharging,
    group: "power",
    image: {
      src: "/images/Services/rvel-power-supply.webp",
      alt: "Industrial electrical control panel and power distribution equipment",
    },
    included: [
      "Power supply planning and coordination across specialisations",
      "Supply and installation support for approved equipment",
      "Integration with existing electrical infrastructure",
      "Testing, commissioning, and handover support as per scope",
    ],
    whyChoose: [
      "One coordinated team across lift, generator, substation, and transformer requirements.",
      "Practical planning for reliable and maintainable power infrastructure.",
      "Clear communication from site assessment through handover.",
    ],
    children: [
      {
        slug: "lift",
        parentSlug: "rvel-power-supply",
        title: powerSupplyTitles.lift,
        short:
          "Power supply solutions and support services for lift systems in commercial and industrial facilities.",
        description:
          "We provide power supply support for lift systems, helping clients plan and implement reliable electrical supply arrangements as part of broader installation or upgrade work.",
        icon: ArrowUpDown,
        image: {
          src: "/images/Services/lift.webp",
          alt: "Commercial lift with stainless steel doors and controls",
        },
        included: [
          "Power supply planning support for lift systems",
          "Coordination with installation and project teams",
          "Equipment and material coordination as required",
          "Support during commissioning phases where included in scope",
        ],
        whyChoose: [
          "Focused support for lift-related power requirements.",
          "Coordination with technical and installation stakeholders.",
          "Service delivery aligned to project needs.",
        ],
      },
      {
        slug: "generator",
        parentSlug: "rvel-power-supply",
        title: powerSupplyTitles.generator,
        short:
          "Generator power supply solutions and support for standby and operational power needs.",
        description:
          "Raj Volt Energy Limited supports generator power supply requirements for commercial and industrial applications, including coordination of supply, installation support, and integration with site systems.",
        icon: Zap,
        image: {
          src: "/images/Services/generator.webp",
          alt: "Industrial standby power generator installation",
        },
        included: [
          "Generator power supply planning support",
          "Supply and installation coordination",
          "Integration support with facility systems",
          "Testing and handover support as per scope",
        ],
        whyChoose: [
          "Support for standby and operational power planning.",
          "Coordinated delivery of supply and installation services.",
          "Practical solutions for facility requirements.",
        ],
      },
      {
        slug: "substation",
        parentSlug: "rvel-power-supply",
        title: powerSupplyTitles.substation,
        short:
          "Substation-related power supply support for industrial and infrastructure projects.",
        description:
          "We provide substation-related power supply support services, assisting with coordination, supply, and installation activities in line with project specifications and safety practices.",
        icon: CircuitBoard,
        image: {
          src: "/images/Services/substation.webp",
          alt: "Electrical substation with transformers and power lines",
        },
        included: [
          "Substation power supply support and coordination",
          "Material and equipment supply coordination",
          "Installation and integration support",
          "Project documentation support as required",
        ],
        whyChoose: [
          "Support for complex power infrastructure needs.",
          "Structured coordination with project stakeholders.",
          "Focus on safe and reliable delivery.",
        ],
      },
      {
        slug: "transformer",
        parentSlug: "rvel-power-supply",
        title: powerSupplyTitles.transformer,
        short:
          "Transformer power supply solutions and installation support for industrial and commercial facilities.",
        description:
          "Raj Volt Energy Limited supports transformer-related power supply needs, including supply coordination, installation support, and integration with existing electrical infrastructure.",
        icon: Cable,
        image: {
          src: "/images/Services/transformer.webp",
          alt: "High-capacity electrical power transformer at a substation",
        },
        included: [
          "Transformer supply coordination support",
          "Installation and site integration support",
          "Coordination with electrical contractors and consultants",
          "Support through commissioning phases where applicable",
        ],
        whyChoose: [
          "Experience supporting power distribution requirements.",
          "Coordinated supply and installation workflows.",
          "Professional execution aligned to project standards.",
        ],
      },
    ],
  },
  {
    slug: "rvel-solar-system",
    title: serviceTitles.solarSystem,
    short:
      "Solar system solutions including supply, installation support, and integration for energy projects.",
    description:
      "We deliver solar system support services for commercial and industrial clients, covering system supply coordination, installation support, and integration planning to support reliable energy performance.",
    icon: Sun,
    group: "safety",
    image: {
      src: "/images/Services/rvel-solar-system.webp",
      alt: "Engineer installing solar panels for a solar power system",
    },
    included: [
      "Solar system supply coordination",
      "Installation support and site coordination",
      "Integration planning with existing power systems",
      "Handover and documentation support as required",
    ],
    whyChoose: [
      "Support for practical solar energy deployments.",
      "Coordinated execution from supply through installation.",
      "Solutions aligned to client energy goals and site conditions.",
    ],
  },
  {
    slug: "rvel-fire-safety",
    title: serviceTitles.fireSafety,
    short:
      "Fire safety system supply and installation support for commercial and industrial facilities.",
    description:
      "Raj Volt Energy Limited provides fire safety solutions with a focus on system supply, installation support, and coordination with project teams to help facilities implement appropriate fire protection measures.",
    icon: Flame,
    group: "safety",
    image: {
      src: "/images/Services/rvel-fire-safety.webp",
      alt: "Industrial fire sprinkler piping and fire protection system",
    },
    included: [
      "Fire safety system supply coordination",
      "Installation support and site coordination",
      "Integration support with building systems",
      "Project coordination through handover stages",
    ],
    whyChoose: [
      "Safety-focused service approach.",
      "Support for commercial and industrial facilities.",
      "Coordinated delivery with project stakeholders.",
    ],
  },
  {
    slug: "rvel-land-scaping",
    title: serviceTitles.landScaping,
    short:
      "Landscaping planning, supply, and installation support for commercial and industrial properties.",
    description:
      "We support clients with landscaping solutions, including site planning coordination, material supply, installation support, and handover assistance aligned to project requirements.",
    icon: Trees,
    group: "safety",
    image: {
      src: "/images/Services/rvel-land-scaping.webp",
      alt: "Landscaping and outdoor green space development",
    },
    included: [
      "Landscaping planning and site coordination",
      "Supply of landscaping materials and plants",
      "Installation and ground preparation support",
      "Handover and ongoing maintenance coordination as agreed",
    ],
    whyChoose: [
      "Solutions tailored to site and application needs.",
      "Coordinated supply and installation services.",
      "Service focused on reliable, lasting results.",
    ],
  },
];

export const serviceHref = (slug: string): string => `/services/${slug}`;

export const childServiceHref = (
  parentSlug: string,
  childSlug: string,
): string => `/services/${parentSlug}/${childSlug}`;

export const servicesByGroup = (group: ServiceGroupId): Service[] =>
  services.filter((service) => service.group === group);

export const serviceBySlug = (slug: string): Service | undefined =>
  services.find((service) => service.slug === slug);

export const childServiceBySlug = (
  parentSlug: string,
  childSlug: string,
): ChildService | undefined =>
  serviceBySlug(parentSlug)?.children?.find(
    (child) => child.slug === childSlug,
  );

export const allChildServices = services.flatMap((parent) =>
  (parent.children ?? []).map((child) => ({ parent, child })),
);
