import React from "react";
import { useRouter } from "next/router";
import { findPlanBySlug } from "@/helpers/plan-list";
import Plan from "@/components/plan/Plan";
import { GetServerSideProps } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

type ISession = {
  user: {
    name: string;
    email: string;
    image: string | null;
  };
  expires: string;
};

const PlanItemPage = ({ trainingWeeks }: { trainingWeeks: string[] }) => {
  const router = useRouter();
  const planId = router.query.planoId as string;
  const plan = Boolean(planId && findPlanBySlug(planId));

  return (
    <Plan
      plan={plan}
      planId={planId}
      trainingWeeks={trainingWeeks}
    />
  );
};

export const getServerSideProps: GetServerSideProps = async context => {
  const session: ISession | null = await getServerSession(context.req, context.res, authOptions);
  const plan = context.params?.planoId as string;
  let trainingWeeks: string[] | null = null;

  if (session === null) {
    return {
      redirect: {
        destination: "/login",
        permanent: false,
      },
    };
  } else {
    const planExists = findPlanBySlug(plan);

    if (planExists) {
      const response = await fetch(`${process.env.NEXTAUTH_URL}/api/plan-weeks/?plan=${plan}`);
      const result = (await response.json()) as {
        weeks: string[];
      };

      trainingWeeks = result.weeks;

      return {
        props: {
          trainingWeeks,
        },
      };
    } else {
      return {
        props: {
          trainingWeeks,
        },
      };
    }
  }
};

export default PlanItemPage;
