import { cn } from "@halmahera/ui/lib/utils";
import { MobileProtectionIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { fill } from "@/i18n/fill";

import type { UseCaseContent } from "./content";
import type { UseCaseId } from "./use-cases";

import "./system-diagrams.css";

type DiagramTexts = UseCaseContent["diagrams"];

function TeamIcon() {
  return <HugeiconsIcon icon={MobileProtectionIcon} aria-hidden className="size-4.5 shrink-0" />;
}

export function SystemTitle({ inControl, children }: { inControl: string; children: string }) {
  return (
    <div className="system-title">
      <h3>{children}</h3>
      <p>
        <TeamIcon />
        {inControl}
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
function GovernmentDiagram({ text }: { text: DiagramTexts["government"] }) {
  return (
    <div className="diagram government-diagram">
      <ul className="reports">
        <li className="diagram-box">{text.reports[0]}</li>
        <li className="diagram-box">{text.reports[1]}</li>
        <li className="diagram-box wide-only">{text.reports[2]}</li>
        <li className="diagram-box">
          <span className="wide-only">{fill(text.moreReports, { count: 97 })}</span>
          <span className="narrow-only">{fill(text.moreReports, { count: 98 })}</span>
        </li>
      </ul>
      <Wire isRightWhenWide className="reports-wire" />
      <Part name={text.problem} className="one-problem">
        <p>{text.problemDetail}</p>
      </Part>
      <span aria-hidden className="officer-wire wide-only">
        <span className="diagram-head" />
      </span>
      <div className="offices">
        <Wire className="narrow-only" />
        <Part name={text.officer} isTeam>
          <p>{text.officerDetail}</p>
        </Part>
        <Wire />
        <Part name={text.office}>
          <p>{text.officeDetail}</p>
        </Part>
      </div>
      <div className="reports-return">
        <Wire isDashed className="narrow-only" />
        <p className="diagram-box">{text.answer}</p>
      </div>
    </div>
  );
}

/** A record goes around the loop until it is complete. */
function HospitalDiagram({ text }: { text: DiagramTexts["hospitals"] }) {
  return (
    <div className="diagram hospital-diagram">
      <Part name={text.system} className="hospital-system">
        <p>{text.systemDetail}</p>
      </Part>
      <Wire isRightWhenWide className="hospital-wire" />
      <Part name={text.check} className="hospital-check">
        <p>{text.checkDetail}</p>
      </Part>
      <div className="hospital-loop">
        <Wire />
        <p className="diagram-label">{text.unsigned}</p>
        <Wire isUp />
        <p className="diagram-label">{text.signed}</p>
      </div>
      <Part name={text.doctor} isTeam className="hospital-doctor">
        <p>{text.doctorDetail}</p>
      </Part>
      <p className="diagram-label hospital-complete">{text.complete}</p>
      <Wire isRightWhenWide className="hospital-sent-wire" />
      <Part name="SATUSEHAT" className="hospital-satusehat">
        <p>{text.platformDetail}</p>
      </Part>
    </div>
  );
}

function NewDay({ text }: { text: DiagramTexts["freight"] }) {
  return (
    <p>
      <s>{text.oldDay}</s> <span className="text-foreground">{text.newDay}</span>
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
function FreightDiagram({ text }: { text: DiagramTexts["freight"] }) {
  return (
    <div className="diagram freight-diagram">
      <ol className="route">
        <Stop name={text.left} state="done" day={<p>{text.done}</p>} />
        <Stop name={text.atSea} state="now" day={<p>{text.now}</p>}>
          <div className="stop-team">
            <Wire isUp className="narrow-only" />
            <Part name={text.team} isTeam>
              <p>{text.teamDetail}</p>
            </Part>
            <Wire className="wide-only" />
          </div>
        </Stop>
        <Stop name={text.customs} state="next" day={<NewDay text={text} />} />
        <Stop name={text.reaches} state="next" day={<NewDay text={text} />} />
      </ol>
      <div className="customer">
        <Wire />
        <Wire className="wide-only" />
        <Part name={text.customer}>
          <p>{text.message}</p>
        </Part>
      </div>
    </div>
  );
}

/** The shop visit and the office use one record. */
function DistributorDiagram({ text }: { text: DiagramTexts["distributors"] }) {
  return (
    <div className="diagram distributor-diagram">
      <Part name={text.shop} isTeam className="shop-visit">
        <ol className="shop-steps">
          {text.steps.map(function renderStep(step) {
            return <li key={step}>{step}</li>;
          })}
        </ol>
      </Part>
      <Wire isTwoWay isRightWhenWide className="shop-wire" />
      <Part name="Toko Melati" className="shop-record">
        <dl>
          <div>
            <dt>{text.stock}</dt>
            <dd>{text.stockAmount}</dd>
          </div>
          <div>
            <dt>{text.invoice}</dt>
            <dd>{text.invoiceState}</dd>
          </div>
          <div>
            <dt>{text.order}</dt>
            <dd>{text.orderAmount}</dd>
          </div>
        </dl>
      </Part>
      <Wire isTwoWay isRightWhenWide className="office-wire" />
      <Part name={text.office} className="office">
        {text.officeDetails.map(function renderDetail(detail) {
          return <p key={detail}>{detail}</p>;
        })}
      </Part>
      <Wire isTwoWay className="today-wire" />
      <Part name={text.today} className="today">
        <p>{text.todayDetail}</p>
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
function ExporterDiagram({ text }: { text: DiagramTexts["exporters"] }) {
  return (
    <div className="diagram exporter-diagram">
      <div className="shipment">
        <Part name={text.batch} isTeam className="batch">
          <p>{text.batchDetail}</p>
        </Part>
        <Wire isUp isRightWhenWide className="buyer-wire" />
        <Part name={text.buyer} className="buyer">
          <p>{text.buyerDetail}</p>
        </Part>
      </div>
      <ul className="collectors">
        {[1, 2, 3, 4].map(function renderCollector(number) {
          return (
            <Collector
              key={number}
              name={fill(text.collector, { number })}
              tracedFarm={number === 2 ? text.farm : undefined}
            />
          );
        })}
      </ul>
      <p className="collectors-note">{text.note}</p>
    </div>
  );
}

export function SystemDiagram({ id, texts }: { id: UseCaseId; texts: DiagramTexts }) {
  const diagrams: Record<UseCaseId, React.ReactNode> = {
    government: <GovernmentDiagram text={texts.government} />,
    hospitals: <HospitalDiagram text={texts.hospitals} />,
    freight: <FreightDiagram text={texts.freight} />,
    distributors: <DistributorDiagram text={texts.distributors} />,
    exporters: <ExporterDiagram text={texts.exporters} />,
  };

  return diagrams[id];
}
