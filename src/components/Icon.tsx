import { Tooltip } from "@kobalte/core/tooltip";

export default function Icon(props: { symbol: string; label: string }) {
  return (
    <div class="inline pr-5 font-[Lilex_Nerd_Font] text-3xl">
      <Tooltip>
        <Tooltip.Trigger>{props.symbol}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content class="rounded-md bg-(--background-color-alternate) p-2 capitalize">
            <Tooltip.Arrow />
            <div>{props.label}</div>
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip>
    </div>
  );
}
