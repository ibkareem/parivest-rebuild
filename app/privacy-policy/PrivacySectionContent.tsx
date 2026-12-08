"use client";

import React, { useEffect } from "react";
import Link from "next/link";

export function PrivacySectionContent() {
  useEffect(() => {
    // Check if there is a hash in the URL
    const hash = window.location.hash.substring(1);
    if (hash) {
      const targetElement = document.getElementById(hash);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
        targetElement.classList.add("highlighted");
      }
    }
  }, []);

  const textHeaderStyle = "text-[#2F363F] font-bold text-[20px] lg:text-[22px] mt-10 mb-4";
  const textContentStyle = "text-[#2F363F] text-[16px] lg:text-[18px] mb-4 leading-[33px]";
  const listStyle = "text-[#2F363F] ml-6 lg:ml-10 list-disc mb-4";
  const listItemStyle = "mb-4";

  return (
    <div className="max-w-4xl mx-auto">
      <p className={textHeaderStyle}>WE ARE COMMITTED TO YOU</p>
      <p className={textContentStyle}>
        PariVest Technologies Limited (&apos;&apos;PariVest&apos;&apos; or
        &ldquo;we&rdquo; or &ldquo;our&rdquo; or &ldquo;us&rdquo;) is committed
        to protecting our client&apos;s personal information which we obtain to
        provide our services, as described here in our Privacy Policy.
      </p>
      <p className={textContentStyle}>
        This Policy is addressed to our current and/or prospective clients whose
        personal information we collect and control in the conduct of our
        business on our website{" "}
        <Link
          href="https://www.parivest.com"
          className="text-underline text-[#2C7CE9]"
        >
          www.parivest.com
        </Link>{" "}
        (the &ldquo;Site&rdquo;) or the Parivest mobile app (the &ldquo;App&rdquo;)
        and the provision of any of our products, features, digital assets,
        services, or any portion thereof (collectively, the
        &ldquo;Service&rdquo;).
      </p>
      <p className={textContentStyle}>
        Our relationship with you is our most important asset. We understand
        that we have been entrusted with your private information, and we use
        our best efforts to maintain that trust. PariVest protects the security
        and confidentiality of the personal information we have received and
        implements controls to ensure that such information is used as permitted
        by law and for proper business purposes in connection with the
        management or servicing of our relationship with you.
      </p>
      <p className={textContentStyle}>
        PariVest does not sell your personal information to anyone. Nor do we
        provide such information to third parties except as required by law or
        for discrete and reasonable business purposes in connection with the
        servicing and management of our relationship with you.
      </p>
      <p className={textContentStyle}>
        Details of our approach to privacy and how your personal information is
        collected and used are set forth in this Policy.
      </p>

      <p className={textHeaderStyle}>What we may collect</p>
      <p className={textContentStyle}>
        Personal identification information &ndash; We collect and use
        information about you to administer our Service. Information collected
        includes:
      </p>
      <ul className={listStyle}>
        <li className={listItemStyle}>
          Personal contact information such as name, contact address, email
          addresses, gender, telephone numbers, details of next of kin,
          photograph and any other information you provide to us when
          registering with the Service;
        </li>
        <li className={listItemStyle}>Demographic information;</li>
        <li className={listItemStyle}>
          Occupation, Career history, professional background and investment
          history;
        </li>
        <li className={listItemStyle}>
          International passport, driver license or any other means of
          identification;
        </li>
        <li className={listItemStyle}>
          Transactional data, including financial information;
        </li>
        <li className={listItemStyle}>
          Information about your computer and your visit to and use of the
          Service including your internet protocol (IP) address, geographical
          location, browser type and version, device characteristics, operating
          system, language preferences, referral source, and information on
          action taken on the Site; and
        </li>
        <li className={listItemStyle}>
          And any other information we may deem necessary, and which may be
          required by the extant Nigerian laws and regulations.
        </li>
      </ul>
      <p className={textContentStyle}>
        We may collect personal identification information from you in a variety
        of ways, including, but not limited to, automatically on visiting the
        Site or the App, registering on the Site, making payments for our
        products and services, subscribing to our newsletter, responding to a
        survey, or filling out a form, and in connection features or resources
        made available on our Site.
      </p>
      <p className={textContentStyle}>
        While using some features of the Service, you may be required to submit
        information about other people. You represent that before disclosing
        such information, you have obtained that person&apos;s consent to the
        disclosure and the processing of his/her/its personal information in
        accordance with this Privacy Policy.
      </p>

      <p className={textHeaderStyle}>
        What Information do we collect from other sources?
      </p>
      <ul className={listStyle}>
        <li className={listItemStyle}>
          Other advisory agreements and legal documents
        </li>
        <li className={listItemStyle}>
          Investment questionnaires and suitability documents
        </li>
        <li className={listItemStyle}>
          Transactional information with us or others
        </li>
        <li className={listItemStyle}>
          Other information needed to service your account[s]
        </li>
      </ul>

      <p className={textHeaderStyle}>How is your personal information used?</p>
      <p className={textContentStyle}>
        We will only use your personal information with the purpose of providing
        you the Service. In providing you with the Service, we will use your
        personal information to:
      </p>
      <ul className={listStyle}>
        <li className={listItemStyle}>
          Monitor, audit, evaluate, and otherwise administer the Service;
        </li>
        <li className={listItemStyle}>
          Provide you with access to protected areas of our Site or App;
        </li>
        <li className={listItemStyle}>
          Provide continuous service to you and conduct business processing
          functions including by providing your personal information to our
          related bodies corporate, contractors, service providers, or other
          third parties;
        </li>
        <li className={listItemStyle}>
          Assist with the administrative, marketing (including direct
          marketing), planning, product or service development, quality control,
          or research purposes of PariVest contractors and service providers;
        </li>
        <li className={listItemStyle}>
          Communicate with you and respond to your inquiries;
        </li>
        <li className={listItemStyle}>
          Conduct investigations and comply with and enforce applicable legal
          requirements, relevant industry standards, contractual obligations,
          and our policies and terms;
        </li>
        <li className={listItemStyle}>
          For other purposes required or authorized by law, including other
          purposes for which you have provided your consent;
        </li>
        <li className={listItemStyle}>
          Protect against, and prevent identify-fraud, copyright infringement,
          unauthorized use and distribution of protected content, and other
          unlawful activity, claims and liabilities; and/or
        </li>
        <li className={listItemStyle}>
          Perform data analysis (such as market and customer research).
        </li>
        <li className={listItemStyle}>
          In the event of a merger, acquisition, divestiture, restructuring,
          reorganization, arrangement, dissolution, liquidation, or other
          similar proceedings (collectively &ldquo;Business Transfer&rdquo;),
          the personal information held by us may constitute part of the asset
          that is transferred.
        </li>
      </ul>
      <p className={textContentStyle}>
        In the event that we use personal information collected for other
        purposes not identified above or in this policy where direct client
        consent is required under applicable laws and/or regulations, we will
        provide specific notice at the time we collect such personal
        information.
      </p>

      <p className={textHeaderStyle}>
        Right to Request Access to your Personal Data
      </p>
      <p className={textContentStyle}>
        We are committed to the protection of our client&apos;s personal data and
        will inform when we disclose your data to third parties. You may request
        for access to your information at no cost and for the update of any
        inaccurate, irrelevant, excessive, outdated, misleading, or unlawfully
        obtained information be corrected, deleted, or in the case of a dispute,
        indicate that a correction has been requested, but not made.
      </p>

      <p className={textHeaderStyle}>
        Your Rights in Relation to Your Personal Data
      </p>
      <p className={textContentStyle}>
        You have rights as an individual which you can exercise in relation to
        the information, we hold about you under certain circumstances.
      </p>
      <p className={textContentStyle}>These rights are to:</p>
      <ul className={listStyle}>
        <li className={listItemStyle}>Request rectification of your Personal Data;</li>
        <li className={listItemStyle}>
          Request the erasure of your personal data in accordance with Nigerian
          Data Protection Regulation and after all due diligence regarding
          reasons for such request have been carried out, act on data;
        </li>
        <li className={listItemStyle}>
          Request the restriction of processing of your personal data;
        </li>
        <li className={listItemStyle}>
          Lodge a complaint about the handling of your personal data with the
          National Information Technology Development Agency (&quot;NITDA&quot;).
        </li>
        <li className={listItemStyle}>
          Ask us not to process your personal data for marketing purposes. We
          will usually inform you (before collecting your data) if we intend to
          use your Personal Data for such purposes or if we intend to disclose
          your Personal Data to any third party for such purposes.
        </li>
        <li className={listItemStyle}>
          Be informed about the existence of automated decision-making
          processes, including profiling as well as meaningful information about
          the logic involved, the significance, and the envisaged consequences
          of such processing.
        </li>
        <li className={listItemStyle}>
          A copy of the personal data we hold about you, as well as the
          information about what we do with it, who we share it with, and how
          long we hold it for.
        </li>
        <li className={listItemStyle}>
          Consent to this Privacy Policy and withdraw your consent at any time.
        </li>
        <li className={listItemStyle}>
          Freely transfer your personal data received from us to any other
          person.
        </li>
      </ul>
      <p className={textContentStyle}>
        We may however withhold personal data that you request to the extent
        permitted by law as well as where it is deemed lawful as directed by a
        court order.
      </p>

      <p className={textHeaderStyle}>How do we protect your information?</p>
      <p className={textContentStyle}>
        To safeguard your personal information from unauthorized access and use,
        we maintain physical, procedural, and electronic security measures. These
        include safeguards such as secure passwords, encrypted file storage and
        a secure office environment. Our technology vendors provide security and
        access control over personal information and have policies over the
        transmission of data. Our associates are trained on their
        responsibilities to protect your personal information.
      </p>
      <p className={textContentStyle}>
        We require third parties that assist in providing our services to you to
        protect the personal information they receive from us.
      </p>

      <p className={textHeaderStyle}>Internet Security</p>
      <p className={textContentStyle}>
        Although we have made efforts to secure data that you submit to us on
        our Site, as our Site is linked to the internet which is inherently
        insecure, we cannot provide any assurance regarding the security of
        transmission of information you communicate to us online. We also cannot
        guarantee that the information you supply will not be intercepted while
        being transmitted over the Internet. Accordingly, any personal
        information or other information that you transmit to us online is
        transmitted at your own risk.
      </p>

      <p className={textHeaderStyle}>
        Links to Third-Party Web Sites and mobile applications
      </p>
      <p className={textContentStyle}>
        As a convenience to you, PariVest may provide hyperlinks to websites
        operated by third parties. When you select these hyperlinks, you will be
        leaving our Site. PariVest has no control over third-party websites or
        applications, their content, or security. Accordingly, when you access
        these third-party websites, it is at your own risk. We encourage you to
        read the associated privacy policies by such third-party websites to
        learn more about their data privacy management practices. PariVest may,
        in its sole discretion, block links to our Site and Content without prior
        notice.
      </p>
      <p className={textContentStyle}>
        To the extent permitted by applicable law, we retain your personal
        information for the period necessary to serve the purposes for which we
        obtained it. We may also retain your personal information beyond such
        period in accordance with applicable laws, regulations, or another lawful
        basis, including but not limited to, compliance with our contractual
        obligations, legal obligations, regulatory obligations, legal claims, or
        another legitimate interest.
      </p>

      <p className={textHeaderStyle}>
        How do we keep your information accurate and up to date?
      </p>
      <p className={textContentStyle}>
        We will endeavor to ensure your personal information is kept accurate,
        complete, up-to-date, and relevant. Please let us know if any of your
        details change. If you feel your personal information is not accurate,
        complete, or up to date, please notify us and we will take reasonable
        steps to ensure it is corrected. You can contact us using the details
        listed below.
      </p>

      <p className={textHeaderStyle}>How long do we retain your information?</p>
      <p className={textContentStyle}>
        We maintain personal data no longer than we need to use it in accordance
        with the PariVest Data Retention Policy. In some circumstances, we may
        retain your personal data for longer periods if in accordance with
        regulatory, legal, tax, or accounting obligations. In all cases, where
        your personal data is no longer required or you request for its deletion,
        we will ensure it is disposed of in a secure manner.
      </p>

      <p className={textHeaderStyle}>Accessing and updating your Personal Data</p>
      <p className={textContentStyle}>
        Whenever you use our services, we aim to provide access to your personal
        data upon request. If that personal data is wrong, we shall update or
        delete such data as soon as possible &ndash; unless we are required to
        keep that personal data for legitimate business or legal purposes for a
        longer period. When users request to update their personal data, we may
        ask them to verify their identity before we execute the request.
      </p>
      <p className={textContentStyle}>
        We shall, at your request, confirm what personal data we hold about you
        and how such personal data is processed. The following categories of
        information regarding user personal data are available upon Request.
      </p>
      <ul className={listStyle}>
        <li className={listItemStyle}>
          The purpose of the processing as well as the legal basis for
          processing;
        </li>
        <li className={listItemStyle}>
          The categories of Personal Data collected, stored and processed;
        </li>
        <li className={listItemStyle}>
          Recipient(s) or categories of recipients that the data is/will be
          disclosed to;
        </li>
      </ul>

      <p className={textHeaderStyle}>Transfer of Your Data to other Jurisdictions</p>
      <p className={textContentStyle}>
        In accordance with extant laws, we may transfer the personal information
        we obtain about you to recipients in countries other than the country in
        which the information originally was collected. To the extent required by
        applicable laws, when we transfer your information to recipients in other
        countries (such as the United Kingdom), we will protect that information
        as described in this policy.
      </p>

      <p className={textHeaderStyle}>
        Do we use &ldquo;cookies&rdquo; or Obtain Personal Information by Automated Means?
      </p>
      <p className={textContentStyle}>
        We may use &ldquo;cookies&rdquo; to help us tailor our Site to better suit
        your needs (for example, we may use cookies to enable us to save any
        personal preferences indicated by you) and to provide a more effective
        route to various components of our Site. Cookies are small text files
        that are stored in your computer&apos;s memory and hard drive when you
        visit certain web pages. They are used to enable Sites to function or to
        provide information to the owners of a Site.
      </p>

      <p className={textHeaderStyle}>Automated Decision Making.</p>
      <p className={textContentStyle}>
        Our Site contains cookies that function as an automated decision-making
        mechanism to determine user location.
      </p>

      <p className={textHeaderStyle}>Third party cookies.</p>
      <p className={textContentStyle}>
        Third-party cookies are cookies set by a website other than the website
        you are currently visiting. When you visit our Site, if we have links to
        third-party websites, you may receive cookies that are set by that third
        party. These cookies are used for the purposes described above. We do not
        control the setting of these third-party cookies, so we suggest you might
        wish to check the third-party websites for more information about their
        use of cookies and how to manage them.
      </p>

      <p className={textHeaderStyle}>Amending internet browser settings to disable cookies</p>
      <p className={textContentStyle}>
        You can configure your browser to accept all cookies, reject all cookies,
        notify you when a cookie is set, or delete cookies that have already been
        set. Each browser is different, so check the &ldquo;Help&rdquo; menu of
        your browser to learn how to change your cookie preferences. You are
        free to decline our cookies if your browser permits, although in that
        case, you may not be able to use certain features on our Site.
      </p>

      <div id="data-deletion" className="mt-10 pt-4">
        <p className={textHeaderStyle}>Data Deletion</p>
        <p className={textContentStyle}>
          We value your privacy and are committed to ensuring the security and
          confidentiality of your personal information. You have the option to
          delete your account and associated data through two methods:
        </p>
        <ol className="text-[#2F363F] ml-6 lg:ml-10 list-decimal mb-4">
          <li className={listItemStyle}>
            <span className="font-bold">Account Deletion Button:</span> You can
            initiate the account deletion process by navigating to the
            &ldquo;Profile Information&rdquo; on the account settings page within
            the PariVest app and clicking on the &ldquo;Delete Account&rdquo;
            button at the bottom of the page.
          </li>
          <li className={listItemStyle}>
            <span className="font-bold">
              Account Deletion Request via Email:
            </span>{" "}
            Alternatively, you can send an account deletion request email to{" "}
            <Link
              href="mailto:support@parivest.com"
              className="text-[#2C7CE9]"
            >
              support@parivest.com
            </Link>{" "}
            from your registered email address with PariVest. Please include
            &ldquo;Account Deletion Request&rdquo; in the subject line and
            provide your relevant account details for verification purposes.
          </li>
        </ol>
        <p className={textContentStyle}>
          Following such requests for account deletion, we will take reasonable
          steps to remove your personal information from our databases and from
          the database of the third parties with whom we have shared your data.
          We will make every effort to ensure the deletion of your information
          in a timely and secure manner.
        </p>
        <p className={textContentStyle}>
          However, the nature of data to be deleted depends on your status on
          the PariVest app.
        </p>
        <ol className="text-[#2F363F] ml-6 lg:ml-10 list-decimal mb-4">
          <li className={listItemStyle}>
            <span className="font-bold">Users with No Transaction History:</span>{" "}
            If you have no transaction history, the following data will be
            deleted upon account deletion:
            <ul className={listStyle}>
              <li>
                Personal details such as Name, phone number, email address, and
                profile image
              </li>
              <li>Bank details</li>
              <li>Employment information</li>
              <li>Investment information</li>
              <li>Identification document</li>
              <li>Next of kin details</li>
            </ul>
          </li>
          <li className={listItemStyle}>
            <span className="font-bold">Users with Transaction History:</span>{" "}
            If you have a transaction history, the following data will be
            deleted upon account deletion:
            <ul className={listStyle}>
              <li>Next of kin details</li>
              <li>Employment information </li>
              <li>Investment information</li>
              <li>Email </li>
              <li>Phone number </li>
              <li>Bank details </li>
            </ul>
          </li>
        </ol>
        <p className={textContentStyle}>
          Please note that once your account is deleted, it may not be possible
          to recover the deleted data. Following your request for the deletion
          of your data from our database, you may not be able to use certain
          features of the App although certain personal data may remain in our
          database following the deletion of your account.
        </p>
        <p className={textContentStyle}>
          We may retain certain data such as your name, transaction history and
          identification documents for legal or regulatory compliance purposes,
          or for legitimate business interests. However, such data will be
          deleted when there is no further legal basis to retain the personal
          data.
        </p>
      </div>

      <p className={textHeaderStyle}>Who is the data controller?</p>
      <p className={textContentStyle}>
        PariVest is a data controller and determines the purposes for and manner
        in which personal data it receives is processed or is to be processed.
      </p>

      <p className={textHeaderStyle}>Any Questions?</p>
      <p className={textContentStyle}>
        If you have any questions regarding this privacy policy or would like to
        exercise your rights, you may contact our Chief Compliance Officer using
        the information below:
      </p>

      <p className={textHeaderStyle}>Who to Contact?</p>
      <p className={textContentStyle}>
        Should you have any queries, please contact us, PariVest Technologies
        Limited on{" "}
        <Link href="tel:+2348179463542" className="text-[#2C7CE9]">
          +234 817 946 3542
        </Link>{" "}
        or{" "}
        <Link href="mailto:support@parivest.com" className="text-[#2C7CE9]">
          {" "}
          support@parivest.com
        </Link>
      </p>
    </div>
  );
}