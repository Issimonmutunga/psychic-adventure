import type { APIRoute } from 'astro';
import { services } from '../data/services';

// A plain-language map of the site for language models and AI search (https://llmstxt.org)
const site = 'https://www.simonmapper.co.ke';

// Live projects shown on /work, newest and most representative first
const projects = [
  ['Mapor', 'https://mapor.simonmapper.co.ke/', 'Interactive map of Kenya where people colour their own area and decide what it means.'],
  ['randomdatafetcher', 'https://simonmaps.shinyapps.io/randomdatafetcher/', 'R Shiny app that fetches open emissions, climate, land-cover and soil data for a country, clips it to the border, and turns it into maps, 3D relief, rankings and tables.'],
  ['OSM Business Analytics', 'https://issimonmutunga.github.io/analytics/', 'Where Kenyan businesses are opening and closing, read from yearly OpenStreetMap snapshots since 2019.'],
  ['Sarateal', 'https://sarateal.simonmapper.co.ke/', 'Agricultural data platform combining market prices, weather and geospatial data in one dashboard.'],
  ['Zoryn', 'https://zoryn.simonmapper.co.ke/', 'Climate intelligence tool with interactive maps and timelines of climate and environmental risk.'],
  ['Flood Depth', 'https://flood.simonmapper.co.ke/', 'Flood extent, depth and probability mapped anywhere on Earth from a free global elevation model.'],
  ['Sway', 'https://sway.simonmapper.co.ke/', 'Sub-millimetre building deformation tracked from an ordinary phone, webcam or security camera.'],
  ['Latent Earth', 'https://le.simonmapper.co.ke/', 'Browser laboratory for finding signals hidden in Earth-observation embeddings.'],
  ['panga kazi', 'https://pangakazi.simonmapper.co.ke/', 'Turns informal WhatsApp and SMS messages into clean, timestamped job records.'],
  ['Property Sales', `${site}/demos/properties/`, 'Geospatial web application with interactive parcel mapping and live availability.'],
  ['Flood Susceptibility Mapping', 'https://github.com/Issimonmutunga/floodske', 'Flood-risk mapping for Kenya from terrain, rainfall and land-use data.'],
  ['Crop Suitability Analysis', 'https://github.com/Issimonmutunga/AHP-Project', 'Multi-criteria (AHP) crop suitability mapping from soil, rainfall, temperature and elevation.'],
  ['Sauti Kwa Ukuta', 'https://fuzzy-waddle-nu.vercel.app/', 'Resource hub for lived narratives, harm reduction and human-rights information.'],
];

// First sentence of each service's search keywords doubles as its description
const firstSentence = (text: string) => (text.match(/^.*?\.(\s|$)/)?.[0] ?? text).trim();

const body = `# Simon Maps

> Simon Maps is the geospatial and software practice of Simon Mutunga in Nairobi, Kenya. It offers GIS, remote sensing, climate and environmental risk analysis, geospatial data engineering, AI automation, cartography, web development and product demo videos, and builds its own mapping and climate tools.

- Based in Nairobi, Kenya; works with clients in Kenya and remotely
- Contact: besimonmutunga@gmail.com, +254 706 085 240 (phone and WhatsApp), or the form at ${site}/contact/

## Pages

- [Home](${site}/): Overview and featured tools
- [Services](${site}/services/): The services offered, each linking to an enquiry form
- [Work](${site}/work/): Selected GIS, climate, mapping and web projects
- [Contact](${site}/contact/): Enquiry form, phone, WhatsApp and email
- [Software](${site}/software/): Who the research tools are for and how data is handled

## Services

${services.map((s) => `- ${s.name}: ${firstSentence(s.keywords)}`).join('\n')}

## Projects

${projects.map(([name, url, about]) => `- [${name}](${url}): ${about}`).join('\n')}

## Project write-ups

- [Zoryn](${site}/zoryn/): Climate intelligence tool
- [Flood Depth](${site}/flood-depth/): Global flood depth mapping
- [Latent Earth](${site}/latent-earth/): Earth-observation embeddings lab
- [Property Sales](${site}/property-sales/): Geospatial property sales application

## Optional

- [Privacy Policy](${site}/privacy/)
- [Terms of Service](${site}/terms/)
- [LinkedIn](https://www.linkedin.com/in/invincible-simon)
- [GitHub](https://github.com/Issimonmutunga)
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
