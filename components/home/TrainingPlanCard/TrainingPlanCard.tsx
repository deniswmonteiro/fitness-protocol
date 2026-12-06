import React from "react";
import Link from "next/link";
import { Card, Spinner } from "react-bootstrap";
import ArrowRightIcon from "@/components/icons/arrow-right-icon";
import { toPlanSlug } from "@/helpers/plan-list";
import styles from "./TrainingPlanCard.module.css";

const TrainingPlanCard = ({ plan }: { plan: string }) => {
  const [loading, setLoading] = React.useState(false);
  const planSlug = toPlanSlug(plan);
  const [firstWord, ...restWords] = plan.split(" ");

  return (
    <div className={styles.trainingPlanCard}>
      <Link
        href={`/plano/${planSlug}`}
        onClick={() => setLoading(true)}>
        <Card className={styles.card}>
          <Card.Body className={styles.cardContent}>
            <p>
              <span>{firstWord}</span> {restWords.join(" ")}
            </p>

            {loading ? (
              <Spinner
                animation="border"
                size="sm"
                className={styles.loading}
              />
            ) : (
              <ArrowRightIcon />
            )}
          </Card.Body>
        </Card>
      </Link>
    </div>
  );
};

export default TrainingPlanCard;
