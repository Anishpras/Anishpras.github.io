import type { APIRoute, GetStaticPaths } from "astro";

import { SERVICES } from "@/data/hire";
import { markdownResponse, serviceMd } from "@/lib/markdown-docs";

export const getStaticPaths = (() =>
  SERVICES.map((service) => ({
    params: { service: service.id },
    props: { service },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  markdownResponse(serviceMd(props.service));
