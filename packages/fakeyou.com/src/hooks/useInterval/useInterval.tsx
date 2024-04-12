import { useEffect, useRef, useState } from "react";

export interface IntervalEvent {
  end: number,
  eventProps: any,
  index: number,
  locked: boolean,
  start: number
}

export interface Props {
  debug?: string,
  end?: number,
  eventProps?: any,
  interval?: number,
  locked?: boolean,
  onTick?: (tickerState: IntervalEvent) => any,
  start?: number
}

export default function useInterval({
  debug,
  end = 3,
  eventProps,
  interval,
  locked = false,
  onTick = () => {},
  start = 0
}: Props) {
  const [ticker,tickerSet] = useState<number|null>(null);
  const config = useRef({  index: start || 0 });

  useEffect(() => {
    
    if (debug) console.log("🌈",ticker,locked);
    if (!ticker && !locked) {
      let newTicker = (cfg: any) => setInterval(() => {
        const { index } = cfg;
        const intervalEvent = { end, eventProps, index, locked, start };

        config.current.index = index < end ? index + 1 : start;

        if (debug) console.log(`⏱️ useInterval at ${ debug }: `, intervalEvent);

        if (!locked) { onTick(intervalEvent) }
      }, interval || 500);

      tickerSet(Number(newTicker(config.current)) || 9999);
    }
    if (ticker && locked) {
      if (debug) console.log("🍉 ticker is locked, removing number: ",ticker);
      tickerSet(null);
      return () => clearInterval(ticker);
    }

  },[debug, end, eventProps, interval, locked, onTick, start, ticker]);

  return config.current;
};