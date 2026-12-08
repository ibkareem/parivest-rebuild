"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export function ReferralSectionContent() {
  const textHeaderStyle = "text-[#2F363F] font-bold text-[20px] lg:text-[22px] mt-10 mb-4";
  const textContentStyle = "text-[#2F363F] text-[16px] lg:text-[18px] mb-4 leading-[33px]";

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className={textHeaderStyle}>Eligibility</p>
        <p className={textContentStyle}>
          The PariVest Refer &amp; Earn program is open to verified users with
          live or matured savings or investment plans.
        </p>
        
        <p className={textHeaderStyle}>Referral Process</p>
        <p className={textContentStyle}>
          Users can refer friends, colleagues, family, or acquaintances using
          their referral code. The referred person must use the code when
          registering on the app to validate the referral. A referral will only
          be valid if the person referred is not an existing PariVest user.
          There are no limits to the number of people a user can refer to the
          program.
        </p>
        
        <p className={textHeaderStyle}>Rewards Criteria</p>
        <p className={textContentStyle}>
          Your referee (the person you referred) must fund an investment OR
          savings plan before a reward is earned. All investment and savings
          plans are eligible for the reward program. Rewards are payable only on
          the first amount deposited in a savings or investment plan. Subsequent
          deposits will not earn rewards.
        </p>
        
        <p className={textHeaderStyle}>Rewards and Redemption</p>
        <p className={textContentStyle}>
          Rewards are earned as soon as a plan is funded by your referee and can
          be viewed on your Refer &amp; Earn dashboard.
        </p>
        <p className={textContentStyle}>
          Investment Plans - You will earn <span className="font-bold">2%</span>{" "}
          on the first investment plan created and funded by your referee.
        </p>
        <p className={textContentStyle}>
          Savings Plans - You will earn <span className="font-bold">1%</span>{" "}
          on the first savings plan created and funded by your referee.
        </p>
        <p className={textContentStyle}>
          Rewards may be redeemed by sending the balance to your naira wallet.
        </p>
        
        <p className={textHeaderStyle}>Referral Fraud</p>
        <p className={textContentStyle}>
          Any attempts to manipulate or engage in fraudulent activities,
          including creating multiple accounts or providing false information,
          may result in disqualification from the reward program. PariVest
          reserves the right to investigate and take appropriate action against
          anyone suspected of fraud.
        </p>
        
        <p className={textHeaderStyle}>Program Changes</p>
        <p className={textContentStyle}>
          PariVest reserves the right to modify or terminate the program at any
          time without prior notice. Changes to the program terms and conditions
          will be communicated to participants through the appropriate channels.
        </p>
        
        <p className={textHeaderStyle}>Privacy</p>
        <p className={textContentStyle}>
          Refer &amp; Earn program participants&apos; information will be managed
          according to the company&apos;s privacy policy.
        </p>
        
        <p className={textHeaderStyle}>Disclaimer</p>
        <p className={textContentStyle}>
          PariVest reserves the right to interpret and make final decisions on
          all matters related to the referral program, including eligibility,
          rewards, and any disputes. The Refer &amp; Earn program is available to
          Nigerian residents only. If you require further information, please
          email us at{" "}
          <Link href="mailto:support@parivest.com" className="text-[#2C7CE9]">
            support@parivest.com
          </Link>
          .
        </p>
      </motion.div>
    </div>
  );
}