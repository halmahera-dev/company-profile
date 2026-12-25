import { cn } from "@halmahera/ui/lib/utils";
import { MobileProtectionIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import type { UseCaseId } from "@/features/use-cases/use-cases";

import "./system-diagrams.css";

function TeamIcon() {
  return <HugeiconsIcon icon={MobileProtectionIcon} aria-hidden className="size-4.5 shrink-0" />;
}

export function SystemTitle({ children }: { children: string }) {
  return (
    <div className="system-title">
      <h3>{children}</h3>
      <p>
        <TeamIcon />
        Your team is in control
      </p>
    </div>
  );
}

/** One part of a system. The icon marks the part where the customer's team is in control. */
function Part({
  name,
  isTeam = false,
  className,
  children,
}: {
  name: string;
  isTeam?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("diagram-box", className)}>
      <p className="diagram-name">
        {name}
        {isTeam && <TeamIcon />}
      </p>
      {children}
    </div>
  );
}

/** Wires go down. In the wide layout a wire can go right. */
function Wire({
  isUp = false,
  isRightWhenWide = false,
  isTwoWay = false,
  isDashed = false,
  className,
}: {
  isUp?: boolean;
  isRightWhenWide?: boolean;
  isTwoWay?: boolean;
  isDashed?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      data-up={isUp || undefined}
      data-wide-right={isRightWhenWide || undefined}
      data-two-way={isTwoWay || undefined}
      data-dashed={isDashed || undefined}
      className={cn("diagram-wire", className)}
    />
  );
}

/** Many reports become one problem, and the answer goes back to the people who reported it. */
function GovernmentDiagram() {
  return (
    <div className="diagram government-diagram">
      <ul className="reports">
        <li className="diagram-box">“There is a big hole near the school.”</li>
        <li className="diagram-box">“My motorbike fell on the broken road.”</li>
        <li className="diagram-box wide-only">“The road by the school is broken again.”</li>
        <li className="diagram-box">
          <span className="wide-only">97 more reports</span>
          <span className="narrow-only">98 more reports</span>
        </li>
      </ul>
      <Wire isRightWhenWide className="reports-wire" />
      <Part name="One problem" className="one-problem">
        <p>AI groups the 100 reports and suggests who should handle them</p>
      </Part>
      <span aria-hidden className="officer-wire wide-only">
        <span className="diagram-head" />
      </span>
      <div className="offices">
        <Wire className="narrow-only" />
        <Part name="Your officer" isTeam>
          <p>Confirms before anything is sent</p>
        </Part>
        <Wire />
        <Part name="Public Works">
          <p>Gets one report and repairs the road</p>
        </Part>
      </div>
      <div className="reports-return">
        <Wire isDashed className="narrow-only" />
        <p className="diagram-box">Everyone who reported it can follow the repair</p>
      </div>
    </div>
  );
}

/** A record goes around the loop until it is complete. */
function HospitalDiagram() {
  return (
    <div className="diagram hospital-diagram">
      <Part name="Your hospital system" className="hospital-system">
        <p>Holds 19 patient records for today</p>
      </Part>
      <Wire isRightWhenWide className="hospital-wire" />
      <Part name="Check" className="hospital-check">
        <p>Is anything missing in the record?</p>
      </Part>
      <div className="hospital-loop">
        <Wire />
        <p className="diagram-label">No signature</p>
        <Wire isUp />
        <p className="diagram-label">Signed, so we check again</p>
      </div>
      <Part name="The doctor" isTeam className="hospital-doctor">
        <p>Sees what is missing and signs the record</p>
      </Part>
      <p className="diagram-label hospital-complete">Complete</p>
      <Wire isRightWhenWide className="hospital-sent-wire" />
      <Part name="SATUSEHAT" className="hospital-satusehat">
        <p>Gets only complete records</p>
      </Part>
    </div>
  );
}

function NewDay() {
  return (
    <p>
      <s>Thursday</s> <span className="text-foreground">Friday</span>
    </p>
  );
}

function Stop({
  name,
  state,
  day,
  children,
}: {
  name: string;
  state: "done" | "now" | "next";
  day: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <li className="stop" data-state={state}>
      <span aria-hidden className="stop-marker" />
      <div className="stop-text">
        <p className="text-foreground">{name}</p>
        {day}
      </div>
      {children}
    </li>
  );
}

/** One delay moves every later stop on the route. */
function FreightDiagram() {
  return (
    <div className="diagram freight-diagram">
      <ol className="route">
        <Stop name="Left Singapore" state="done" day={<p>Done</p>} />
        <Stop name="At sea" state="now" day={<p>Now</p>}>
          <div className="stop-team">
            <Wire isUp className="narrow-only" />
            <Part name="Your team" isTeam>
              <p>Adds a delay once, and every later stop changes</p>
            </Part>
            <Wire className="wide-only" />
          </div>
        </Stop>
        <Stop name="Customs check" state="next" day={<NewDay />} />
        <Stop name="Reaches Jakarta" state="next" day={<NewDay />} />
      </ol>
      <div className="customer">
        <Wire />
        <Wire className="wide-only" />
        <Part name="Your customer sees">
          <p>“The ship is one day late. Your container now arrives on Friday.”</p>
        </Part>
      </div>
    </div>
  );
}

/** The shop visit and the office use one record. */
function DistributorDiagram() {
  return (
    <div className="diagram distributor-diagram">
      <Part name="At the shop" isTeam className="shop-visit">
        <ol className="shop-steps">
          <li>Check the stock and the unpaid invoice</li>
          <li>Collect the payment</li>
          <li>Send the order</li>
        </ol>
      </Part>
      <Wire isTwoWay isRightWhenWide className="shop-wire" />
      <Part name="Toko Melati" className="shop-record">
        <dl>
          <div>
            <dt>Rice in stock</dt>
            <dd>48 sacks</dd>
          </div>
          <div>
            <dt>Last invoice</dt>
            <dd>14 days late</dd>
          </div>
          <div>
            <dt>New order</dt>
            <dd>20 sacks</dd>
          </div>
        </dl>
      </Part>
      <Wire isTwoWay isRightWhenWide className="office-wire" />
      <Part name="At the office" className="office">
        <p>Sees the same numbers at the same time</p>
        <p>Knows who still owes you before more stock goes out</p>
      </Part>
      <Wire isTwoWay className="today-wire" />
      <Part name="What you have today" className="today">
        <p>Stock list, unpaid invoices</p>
      </Part>
    </div>
  );
}

const farmsPerCollector = 6;

function Collector({ name, tracedFarm }: { name: string; tracedFarm?: string }) {
  return (
    <li className="collector" data-traced={tracedFarm ? true : undefined}>
      <div className="collector-row">
        <p className="collector-name">{name}</p>
        <div aria-hidden className="farms">
          {tracedFarm && <span className="farm-trace" />}
          {Array.from({ length: farmsPerCollector }, (_, index) => (
            <span key={index} className="farm" />
          ))}
        </div>
      </div>
      {tracedFarm && <p className="farm-place">{tracedFarm}</p>}
    </li>
  );
}

/** Every batch leads back to its farms. One path is lit from the batch to a farm. */
function ExporterDiagram() {
  return (
    <div className="diagram exporter-diagram">
      <div className="shipment">
        <Part name="Coffee batch 0412" isTeam className="batch">
          <p>You send the farm locations with the coffee</p>
        </Part>
        <Wire isUp isRightWhenWide className="buyer-wire" />
        <Part name="Your buyer" className="buyer">
          <p>Can open all 24 farm locations</p>
        </Part>
      </div>
      <ul className="collectors">
        <Collector name="Collector 1" />
        <Collector name="Collector 2" tracedFarm="Farm 07, 4.62°&nbsp;N,&nbsp;96.84°&nbsp;E" />
        <Collector name="Collector 3" />
        <Collector name="Collector 4" />
      </ul>
      <p className="collectors-note">
        Collectors log each purchase on their phones, with or without a signal
      </p>
    </div>
  );
}

export const systems: Record<UseCaseId, { title: string; Diagram: React.ComponentType }> = {
  government: { title: "Government system", Diagram: GovernmentDiagram },
  hospitals: { title: "Hospital system", Diagram: HospitalDiagram },
  freight: { title: "Freight system", Diagram: FreightDiagram },
  distributors: { title: "Distributor system", Diagram: DistributorDiagram },
  exporters: { title: "Exporter system", Diagram: ExporterDiagram },
};
