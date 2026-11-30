import { FAQItem } from "@/components/FAQAccordion";

export const faqs: FAQItem[] = [
  {
    question: "What is the PariVest App?",
    answer:
      "The PariVest app brings users closer to the world of UK real estate from the comfort of their homes. Invest in a portfolio of UK real estate and earn returns in pounds. If you prefer to get your returns in naira, we have an option for you too.",
    ans: "Now you can open a savings plan with us and save for that special item or event. Open a Target Saver plan and we will help you achieve your goals. Alternatively, open a Flexi-Save plan and save any amount whenever you want.",
  },
  {
    question: "How do I get started?",
    answer:
      "Download the app from the Play Store or App Store to access the platform. Complete the Know Your Customer (KYC) section to get full access to all app features.",
  },
  {
    question: "Why do you need my bank details?",
    answer:
      "We use your bank details and other information you give us to verify your identity. We also use it to pay you when you request a withdrawal.",
  },
  {
    question: "How do I fund my wallet?",
    answer:
      "Go to your Home page and click on the Fund Wallet button. Enter the amount of money you want to add and follow the on-screen instructions.",
  },
  {
    question: "How do I invest?",
    answer:
      "To invest, go to your dashboard and click on Investments. Select your preferred investment currency and product under the Explore tab. Click on the Invest button, select your preferred investment plan and amount, then proceed to make payment.",
    ans: "Interest will accrue daily on the app and will be paid into your wallet every three months. Any interest paid to your wallet can be withdrawn at any time. At the end of the investment period, the capital will be paid to your wallet and will be available for withdrawal.",
  },
  {
    question: "How do I create a savings plan?",
    rates: (
      <div className="faq-rates">
        <div>
          <p className="font-bold">Flexi-Save</p>
          <ul>
            <li>
              Click on the Savings button from your home page and select
              Flexi-Save GBP or Flexi-Save NGN.
            </li>
            <li>Click on Create Plan at the bottom of your screen.</li>
            <li>
              Enter the amount of money you want to add and click on Next.
            </li>
            <li>Select your payment option and confirm your payment.</li>
          </ul>
        </div>
        <div>
          <p className="font-bold">Target Saver</p>
          <ul>
            <li>
              Click on the Savings button from your Home page and select Target
              Saver GBP or Target Saver NGN.
            </li>
            <li>Click on Create Plan at the bottom of your screen.</li>
            <li>Select or choose a plan name and click on Next.</li>
            <li>Select a duration and click on Next.</li>
            <li>Select your savings frequency and click on Next.</li>
            <li>Click on Add Fund from the Savings Summary page.</li>
            <li>
              Enter the amount of money you want to add and click on Next.
            </li>
            <li>Select your payment option and confirm your payment.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    question: "Can I monitor my savings and investments?",
    answer:
      "You can monitor the performance of all savings and investments from your home screen. The total balance figure tells the value of all savings and investments you have with PariVest.",
    ans: "You can also monitor individual savings and investment plans by viewing Active plans from the savings or investments page.",
  },
  {
    question: "Can I invest in more than one product or tenor at a time?",
    answer:
      "Yes, you can invest in any of our available products as often as you like.",
  },
  {
    question: "How often do you pay interest?",
    answer:
      "For investment plans, interest is paid every 3 months into your wallet.",
    ans: "For savings plans, interest is paid monthly.",
    ans2: "Flexi-Save interest will be available for withdrawal after the initial 30-day restriction period.",
    ans3: "Target Saver interest is only available at the end of your savings plan or when a plan is terminated.",
  },
  {
    question: "Can I withdraw my capital at any time?",
    answer:
      "All investments are held to maturity and cannot be broken. Therefore, you cannot withdraw or break a plan once it is live.",
    ans: "Withdrawals from savings plans are only possible after the initial 30-day restriction period.",
    ans2: "Wallet top-ups must be invested, placed in a savings plan or held in your wallet for a minimum of 30 days. Any withdrawal request made within the 30-day period will be paid back to the source of funds and will attract a 2% fee, subject to a minimum fee of ₦1,000.",
    ans3: "Please DO NOT fund your wallet if you do not intend to place it in a plan or leave it in your wallet for the minimum 30-day period.",
  },
  {
    question:
      "How long does it take for my account to be credited after making a withdrawal request?",
    answer:
      "Withdrawals are typically processed within 24 working hours. However, withdrawal requests made on Friday or over the weekend will be processed on the following Monday.",
  },
  {
    question: "What are the minimum amounts for investments and savings?",
    answer:
      "The minimum investment is £10 for the FI UK Real Estate plan and ₦10,000 for the Fixed Income NGN plan.",
    ans: "There is no minimum amount for our savings plans.",
  },
  {
    question: "Is my money safe?",
    answer:
      "All client funds are held by Futureview Asset Management Limited, a Securities and Exchange Commission (SEC) regulated entity. All investment properties are insured by regulated insurance companies.",
  },
  {
    question: "Do you have a physical address?",
    answer:
      "Yes, we do. Our office is at Plot 78, Block 28, Babatope Bejide Crescent, Off Emma Abimbola Cole Street, Lekki Phase 1, Lagos, Nigeria.",
  },
  {
    question: "What if I need to speak to a Customer Experience Agent?",
    rates: (
      <div className="faq-rates">
        <p className="font-bold">You can reach out to us through:</p>
        <ul>
          <li>
            Email:{" "}
            <a href="mailto:Support@parivest.com">Support@parivest.com</a>
          </li>
          <li>
            Call only: <a href="tel:+2349132566810">+234 913 256 6810</a>
          </li>
          <li>
            WhatsApp only:{" "}
            <a href="https://wa.me/2348179463542">+234 817 946 3542</a>
          </li>
          <li>
            Call and WhatsApp:{" "}
            <a href="tel:+2347084893600">+234 708 489 3600</a>
          </li>
        </ul>
      </div>
    ),
  },
  {
    question: "What is the PariVest Refer & Earn Program?",
    answer:
      "The PariVest Refer & Earn program allows users of the app to earn rewards when they refer their friends and family to the PariVest app.",
  },
  {
    question: "How do I get my referral code?",
    answer:
      "Your referral code will be visible on your Refer & Earn dashboard when you fund a plan. Existing users with live or matured plans will automatically see their code on the dashboard.",
  },
  {
    question: "How do I participate in the Referral Program?",
    answer:
      "You can participate by sharing your unique referral code or the link with your contacts. Ensure they register on the app using your code. Rewards will be activated when a savings or investment plan is funded.",
    ans: "You can refer as many people as you want and rewards can be withdrawn directly to your NGN wallet.",
  },
  {
    question: "What rewards do I get?",
    answer: "Investment Plans — 2% of the initial amount funded",
    ans: "Savings Plans — 1% of the initial amount funded",
    ans2: "Rewards are available as soon as the person referred funds a plan. You can track them on your app's Refer & Earn dashboard.",
  },
];
