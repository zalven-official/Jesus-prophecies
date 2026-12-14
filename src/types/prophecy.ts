// Shape of public/messianic_prophecies_with_ml.json

export type CandidateRanking = {
  candidates: RankedCandidate[];
  embedding_search: string;
  method: string;
  result: string;
};

export type ClassificationConfidence = 'High' | 'Low' | 'Moderate';

export type ConsistencyModel = ModelScores & {
  changes_from_review: string;
  flag_rule: string;
  flagged_entries_final_run: number;
  flagged_entries_first_run: number;
  majority_baseline_accuracy: number;
  method: string;
  strongest_signals_toward_Direct: FeatureWeight[];
  strongest_signals_toward_Indirect: FeatureWeight[];
  text_only_model: ModelScores & { note: string };
  validation: string;
  what_the_accuracy_means: string;
  why_not_100_percent: string;
};

export type CriticalReview = {
  evidence_note: string;
  fulfillment_evidence: string;
  jewish_reading: string;
  main_objection: string;
  objections: { from: string; objection: string }[];
  response: string;
  specific_review: boolean;
};

/** A feature name and its weight. */
export type FeatureWeight = [feature: string, weight: number];

export type KMeansClustering = {
  adjusted_rand_index_k2_vs_direct_indirect: number;
  adjusted_rand_index_vs_category: number;
  adjusted_rand_index_vs_direct_indirect: number;
  clusters: ProphecyCluster[];
  k_selected: number;
  method: string;
  what_it_means: string;
};

export type MlAssessment = {
  agrees_with_label: boolean;
  changed_by_ml_review?: MlReviewChange;
  cluster_top_terms: string[];
  corroborated_by_embedding_search?: string;
  discovered_by_ml?: MlDiscovery;
  flagged_for_review: boolean;
  kmeans_cluster: number;
  p_direct: number;
  predicted_type: ProphecyType;
  reference_added_by_ml?: MlDiscovery;
  review_outcome?: string;
  top_signals: MlSignal[];
};

export type MlDiscovery = {
  candidate: string;
  candidate_p_direct: number;
  method: string;
  rank: string;
  why_added: string;
};

export type MlReviewChange = {
  first_run_p_direct: number;
  label_after: string;
  label_before: string;
  why: string;
};

export type MlSignal = {
  feature: string;
  pushes_toward: ProphecyType;
  weight: number;
};

export type MlSummary = {
  candidate_ranking: CandidateRanking;
  consistency_model: ConsistencyModel;
  field_guide: Record<string, string>;
  kmeans_clustering: KMeansClustering;
  purpose: string;
};

export type ModelScores = {
  accuracy: number;
  macro_f1: number;
  roc_auc: number;
};

export type NtUse =
  | 'Allusion or verbal echo'
  | 'Explicit citation or explicit typological reference'
  | 'Explicit fulfilment formula'
  | 'No NT reference to this OT text (thematic correspondence)'
  | 'Unmarked quotation';

export type Prophecy = {
  audit_changes: string[];
  category: string;
  classification_basis: string;
  classification_confidence: ClassificationConfidence;
  critical_review: CriticalReview;
  early_jewish_reception: string;
  fulfillment_explanation: string;
  id: number;
  legacy_id: null | number;
  ml_assessment: MlAssessment;
  new_testament_references: string[];
  nt_use: NtUse;
  old_testament_references: string[];
  old_testament_summary: string;
  prophecy_title: string;
  prophecy_type: ProphecyType;
  textual_notes: string;
  verification: string;
  versification_note: string;
};

export type ProphecyCluster = {
  cluster: number;
  examples: string[];
  share_direct: number;
  size: number;
  top_terms: string[];
};

export type ProphecyData = {
  metadata: ProphecyMetadata;
  ml_summary: MlSummary;
  prophecies: Prophecy[];
};

export type ProphecyMetadata = {
  direct: number;
  entries: number;
  generated: string;
  indirect: number;
  reproduce_with: string;
  text_sources: string;
  title: string;
};

export type ProphecyType = 'Direct' | 'Indirect';

export type RankedCandidate = {
  decision: string;
  p_direct: number;
  rank: number;
  reference: string;
};
