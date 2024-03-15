import { useEffect, useRef, useState } from "react";

export interface IntervalEvent {
  end: number,
  index: number,
  start: number,
}

export default function useInterval(props: any) {
  const [ticker,tickerSet] = useState<number|null>(null);
  const config = useRef({
    index: props.start || 0,
    ...props
  });

  useEffect(() => {
    if (!ticker) {
      let newTicker = (cfg: any, props: any) => setInterval(() => {
        const { end = 3, index, locked = false, onTick = (e: IntervalEvent, props: any) => {}, start = 0 } = cfg;
        config.current.index = index < end ? index + 1 : start;

        console.log("💧",props);

        if (!locked) {
          onTick(cfg, props);
        }
      }, props.interval || 500);

      if (props.debug) console.log("👩🏻‍🚒",config.current);

      tickerSet(Number(newTicker(config.current, props)) || 9999);
    }
    if (ticker && props.locked !== config.current.locked) {
      console.log("🍉",ticker);
      config.current.locked = props.locked;
      tickerSet(null);
      return () => clearInterval(ticker);
    }

  },[props,ticker]);

  return config.current;
};