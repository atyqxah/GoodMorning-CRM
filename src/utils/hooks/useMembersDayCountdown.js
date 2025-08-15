import { differenceInMilliseconds } from "date-fns";
import { useEffect, useState } from "react";
import axiosClient from "../axiosClient";

export const useMembersDayCountdown = () => {
  const [isMembersDay, setIsMembersDay] = useState(false);
  const [loyaltyCampaign, setLoyaltyCampaign] = useState();
  const [countdown, setCountdown] = useState(0);
  const [realTimeCountdown, setRealTimeCountdown] = useState();
  const [activeHappyHour, setActiveHappyHour] = useState(null);
  const [upcomingHappyHour, setUpcomingHappyHour] = useState([]);

  const diffDays = Math.floor(realTimeCountdown / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(
    (realTimeCountdown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const diffMinutes = Math.floor(
    (realTimeCountdown % (1000 * 60 * 60)) / (1000 * 60)
  );
  const diffSeconds = Math.floor((realTimeCountdown % (1000 * 60)) / 1000);

  //* Fetch loyalty campaign data only once
  useEffect(() => {
    const getLoyaltyCampaign = async () => {
      try {
        const res = await axiosClient.get(
          `${process.env.REACT_APP_API_DOMAIN_URL}/campaigns/${process.env.REACT_APP_CAMPAIGN_ID}`
        );
        setLoyaltyCampaign(res.data);
      } catch (error) {
        console.error("Error fetching loyalty campaign:", error);
      }
    };

    if (!loyaltyCampaign) {
      getLoyaltyCampaign();
    }
  }, [loyaltyCampaign]);

  //* Calculate countdown based on campaign data
  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      const happyHours = loyaltyCampaign?.config?.happyHour;

      if (!happyHours || happyHours.length === 0) {
        setCountdown(0);
        setRealTimeCountdown(0);
        return;
      }

      const sortedHappyHours = [...happyHours].sort((a, b) => {
        return new Date(a.startAt).getTime() - new Date(b.startAt).getTime();
      });

      let foundActiveOrNext = false;

      //* Active
      for (const happyHour of sortedHappyHours) {
        const starting = new Date(happyHour.startAt + "T00:00:00");
        const ending = new Date(happyHour.endAt + "T00:00:00");

        if (now.getTime() < starting.getTime()) {
          setIsMembersDay(false);
          const newCountdown = differenceInMilliseconds(starting, now);
          setCountdown(newCountdown);
          setRealTimeCountdown(newCountdown);
          foundActiveOrNext = true;
          break;
        } else if (now.getTime() <= ending.getTime()) {
          setActiveHappyHour(happyHour);
          setIsMembersDay(true);
          const newCountdown = differenceInMilliseconds(ending, now);
          setCountdown(newCountdown);
          setRealTimeCountdown(newCountdown);
          foundActiveOrNext = true;
          break;
        }
      }

      //* Upcoming
      for (const happyHour of sortedHappyHours) {
        // const starting = new Date(happyHour.startAt + "T00:00:00");

        // if (now.getTime() < starting.getTime()) {
          setUpcomingHappyHour((prev) => {
            const date = new Date(happyHour.startAt).getDate();
            if (prev.includes(date)) return prev;
            
            return [...prev, date].sort((a, b) => a - b);
          });
        // }
      }

      if (!foundActiveOrNext) {
        setIsMembersDay(false);
        setCountdown(0);
        setRealTimeCountdown(0);
      }
    };

    if (loyaltyCampaign) {
      calculateCountdown();
    }
  }, [loyaltyCampaign, setIsMembersDay]);

  // Update countdown every second
  useEffect(() => {
    if (countdown <= 0) return;

    const interval = setInterval(() => {
      setRealTimeCountdown((prev) => {
        const newValue = prev - 1000;
        return newValue > 0 ? newValue : 0;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [countdown]);

  // // Recalculate when countdown reaches zero
  // useEffect(() => {
  //   if (realTimeCountdown <= 0 && countdown > 0) {
  //     const now = new Date();
  //     const happyHours = loyaltyCampaign?.config?.happyHour;

  //     if (happyHours && happyHours.length > 0) {
  //       const sortedHappyHours = [...happyHours].sort((a, b) => {
  //         return new Date(a.startAt).getTime() - new Date(b.startAt).getTime();
  //       });

  //       let foundNext = false;

  //       for (const happyHour of sortedHappyHours) {
  //         const starting = new Date(happyHour.startAt + "T00:00:00");
  //         const ending = new Date(happyHour.endAt + "T23:59:59");

  //         if (now.getTime() < starting.getTime()) {
  //           setIsMembersDay(false);
  //           const newCountdown = differenceInMilliseconds(starting, now);
  //           setCountdown(newCountdown);
  //           setRealTimeCountdown(newCountdown);
  //           foundNext = true;
  //           break;
  //         } else if (now.getTime() <= ending.getTime()) {
  //           setIsMembersDay(true);
  //           const newCountdown = differenceInMilliseconds(ending, now);
  //           setCountdown(newCountdown);
  //           setRealTimeCountdown(newCountdown);
  //           foundNext = true;
  //           break;
  //         }
  //       }

  //       if (!foundNext) {
  //         setIsMembersDay(false);
  //         setCountdown(0);
  //         setRealTimeCountdown(0);
  //       }
  //     }
  //   }
  // }, [realTimeCountdown, countdown, loyaltyCampaign, setIsMembersDay]);

  return {
    diffDays,
    diffHours,
    diffMinutes,
    diffSeconds,
    activeHappyHour,
    upcomingHappyHour,
    realTimeCountdown,
    isMembersDay
  };
};
