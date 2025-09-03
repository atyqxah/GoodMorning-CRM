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

  //* Helper function to generate recurring dates
  const generateRecurringDates = (happyHour, monthsAhead = 12) => {
    const dates = [];
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    for (let i = 0; i <= monthsAhead; i++) {
      const targetMonth = currentMonth + i;
      const year = currentYear + Math.floor(targetMonth / 12);
      const month = targetMonth % 12;

      const recurringDate = new Date(year, month, happyHour.recurringDay, 0, 0, 0);
      console.log(recurringDate)

      if (recurringDate.getDate() === happyHour.recurringDay) {
        const startDate = new Date(happyHour.startAt + "T00:00:00");
        const endDate = new Date(happyHour.endAt + "T23:59:59");
        
        if (recurringDate >= startDate && recurringDate <= endDate) {
          const year = recurringDate.getFullYear();
          const month = String(recurringDate.getMonth() + 1).padStart(2, '0');
          const day = String(recurringDate.getDate()).padStart(2, '0');
          
          dates.push({
            ...happyHour,
            date: `${year}-${month}-${day}`
          });
        }
      }
    }
    
    return dates;
  };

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

    if (!loyaltyCampaign) getLoyaltyCampaign();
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

      const allHappyHourDates = [];
      
      for (const happyHour of happyHours) {
        if (happyHour.cycleType === "RECURRING_DAY" && happyHour.recurringDay) {
          const recurringDates = generateRecurringDates(happyHour);
          allHappyHourDates.push(...recurringDates);
        } else {
          allHappyHourDates.push({
            ...happyHour,
            date: happyHour.startAt
          });
        }
      }

      const sortedHappyHours = allHappyHourDates.sort((a, b) => {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });

      let foundActiveOrNext = false;

      //* Check for active or next happy hour
      for (const happyHour of sortedHappyHours) {
        const happyHourDate = happyHour.date;
        const starting = new Date(happyHourDate + "T00:00:00");
        const ending = new Date(happyHourDate + "T23:59:59");

        // If this happy hour is in the future, set countdown to it
        if (now.getTime() < starting.getTime()) {
          setIsMembersDay(false);
          setActiveHappyHour(null);
          const newCountdown = differenceInMilliseconds(starting, now);
          setCountdown(newCountdown);
          setRealTimeCountdown(newCountdown);
          foundActiveOrNext = true;
          break;
        } 
        
        // If this happy hour is currently active
        if (now.getTime() <= ending.getTime()) {
          setActiveHappyHour(happyHour);
          setIsMembersDay(true);
          const newCountdown = differenceInMilliseconds(ending, now);
          setCountdown(newCountdown);
          setRealTimeCountdown(newCountdown);
          foundActiveOrNext = true;
          break;
        }
      }

      //* Set upcoming happy hour dates
      const upcomingDates = [];
      for (const happyHour of sortedHappyHours) {
        const starting = new Date(happyHour.date + "T00:00:00");
        
        if (now.getTime() < starting.getTime()) {
          const date = new Date(happyHour.date).getDate();
          if (!upcomingDates.includes(date)) {
            upcomingDates.push(date);
          }
        }
      }
      
      setUpcomingHappyHour(upcomingDates.sort((a, b) => a - b));

      if (!foundActiveOrNext) {
        setIsMembersDay(false);
        setActiveHappyHour(null);
        setCountdown(0);
        setRealTimeCountdown(0);
      }
    };

    if (loyaltyCampaign) {
      calculateCountdown();
    }
  }, [loyaltyCampaign, setIsMembersDay]);

  //* Update countdown every second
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

  return {
    diffDays,
    diffHours,
    diffMinutes,
    diffSeconds,
    activeHappyHour,
    upcomingHappyHour,
    realTimeCountdown,
    isMembersDay,
  };
};