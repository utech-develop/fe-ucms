"use client";

import { useState } from "react";

import { Button } from "@/shared/ui/button";
import { Panel, PanelBody, PanelHeader } from "@/shared/ui/panel";
import { Price, PriceTotal } from "@/shared/ui/price";
import { QuantityStepper } from "@/shared/ui/quantity-stepper";

import { SAMPLE } from "../data/samples";

const ADULT = 3_290_000;
const CHILD = 2_490_000;

/** Panel + QuantityStepper + PriceTotal, wired the way the tour page will use them. */
export function BookingBoxDemo() {
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  return (
    <Panel elevated aria-label="Booking box" className="max-w-[360px]">
      <PanelHeader>
        <Price amount={ADULT} size="lg" />
      </PanelHeader>
      <PanelBody>
        <QuantityStepper {...SAMPLE.adults} value={adults} onChange={setAdults} min={1} max={20} />
        <QuantityStepper {...SAMPLE.children} value={children} onChange={setChildren} max={20} />
        <PriceTotal label="Total" amount={adults * ADULT + children * CHILD} />
        <Button size="xl">Button xl</Button>
      </PanelBody>
    </Panel>
  );
}
