# Messianic prophecy dataset: audit and expansion report

Visit here: https://zalven-official.github.io/Jesus-prophecies/

Dec 14, 2026 · @Lands

## Summary of results

The audited dataset has 405 entries (214 Direct, 191 Indirect): the 336 original entries, corrected, plus 69 new ones. All 525 Old Testament references were retrieved and read against the KJV. Hebrew (Westminster Leningrad Codex) and Greek (Rahlfs LXX) texts were compared where wording or numbering is in question.

| Measure                                        | Result                                               |
| ---------------------------------------------- | ---------------------------------------------------- |
| Entries                                        | 405 (336 audited, 69 added)                          |
| Direct / Indirect                              | 214 / 191 (was 204 / 132)                            |
| Reclassified                                   | 25 (21 Direct to Indirect, 4 Indirect to Direct)     |
| Content corrections                            | 19 entries                                           |
| OT references read against source text         | 525 of 525                                           |
| NT references read against source text         | 338 of 879; random sample of 106 more found 0 errors |
| Entries with MT/LXX/DSS/Greek NT textual notes | 160                                                  |
| Entries with MT or LXX versification notes     | 119                                                  |
| Entries with early Jewish reception notes      | 47                                                   |

No cited verse was found to be wrong or misnumbered. The substantive changes concern classification: the Direct/Indirect line is now drawn by explicit, written criteria, and each entry states its basis and a confidence level. The biggest change: all 17 Psalm 22 entries are now Indirect, a judgment theologians should review (see Limitations).

Deliverables: `messianic_prophecies_v2.json` (the dataset; messianic\_prophecies\_with\_ml.json is the same data with each entry's model assessment and the model summary), `ml_analysis.py` and `verify.py` (reproducible checks), and `ml_results.json` (model output).

## Scope, sources and tools

Every cited verse was checked against the texts below, retrieved through the Bible Atlas and Study Bible research tools.

| Text or tradition                    | Edition used                                                                                                                | How it was used                                                                             |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| English (KJV)                        | King James Version                                                                                                          | Every OT reference; 321 NT references; random NT sample                                     |
| English (BSB)                        | Berean Standard Bible                                                                                                       | NT spot checks where the critical text differs from the KJV (e.g. Luke 9:35, Matthew 27:35) |
| Hebrew (MT)                          | Westminster Leningrad Codex (STEPBible TAHOT)                                                                               | Versification and readings at contested verses                                              |
| Greek OT (LXX)                       | Rahlfs 1935, with Brenton where his Greek matches                                                                           | LXX readings quoted in the NT; Psalm and Jeremiah numbering                                 |
| Dead Sea Scrolls                     | Variant records (e.g. 4QDeut-q, 1QIsa-a, 4Q Isaiah scrolls, Mur88)                                                          | Deuteronomy 32:43, Isaiah 61:1, Amos 9:12, Isaiah 53:11                                     |
| Greek NT                             | Critical-text readings (NA28-type), noted against the KJV's Textus Receptus                                                 | Luke 22:43-44, 23:34, Mark 15:28, Matthew 21:44 and others                                  |
| Second Temple and rabbinic reception | Qumran texts, Targums, Psalms of Solomon, 1 Enoch, Talmud                                                                   | Early Jewish messianic readings, recorded separately                                        |
| Expansion source                     | Bible Prophecy Explorer messianic dataset (CC BY 4.0), based on J. Barton Payne, _Encyclopedia of Biblical Prophecy_ (1973) | 258 items cross-matched; gaps assessed                                                      |

The NIV could not be checked: its text is copyrighted and was not available through these tools. The NIV agrees with the KJV on verse numbering for every reference in the dataset, so citations are unaffected. Where NIV wording follows a variant (e.g. 'light' in Isaiah 53:11), the textual notes say so.

## Classification criteria

An entry is **Direct** when three conditions hold; otherwise it is **Indirect**.

1. The OT text, read in its own literary context, looks to the future.
2. Its subject is a coming agent (king, servant, prophet, priest) or an event of the messianic age.
3. The NT identifies Jesus as that agent or his work as that event. It may do so by citing the verse, alluding to it, or applying the same promise complex (such as the Davidic covenant) or a neighbouring verse of the same oracle.

Two tie-breakers apply. When the NT applies a text to its original referent (Isaiah 10:22, the remnant of Israel), the entry stays Direct. When the NT redirects a text to a new referent (Hosea 2:23 and Isaiah 65:1, Israel to the Gentiles), it is Indirect. A psalm is Direct only if it belongs to the Davidic-covenant or royal group, or if the NT argues David could not have spoken of himself (Psalm 16, in Acts 2:29-31).

| Basis                                                           | Type     | Entries | What it covers                                                   |
| --------------------------------------------------------------- | -------- | ------- | ---------------------------------------------------------------- |
| Predictive oracle                                               | Direct   | 100     | Prophetic texts with a future horizon (Micah 5:2, Zechariah 9:9) |
| Isaianic Servant text                                           | Direct   | 51      | Isaiah 42; 49; 50; 52:13-53:12; 61                               |
| Davidic-covenant promise or royal psalm                         | Direct   | 31      | 2 Samuel 7; Psalms 2, 21, 45, 72, 89, 110, 132                   |
| Eschatological YHWH text applied to Jesus                       | Direct   | 15      | God's future coming or reign (Isaiah 40:3, Joel 2:32)            |
| Patriarchal or Mosaic promise                                   | Direct   | 11      | Genesis 3:15; 12:3; 49:10; Numbers 24:17; Deuteronomy 18:15      |
| Psalm the NT says David spoke as a prophet                      | Direct   | 3       | Psalm 16:9-11                                                    |
| Righteous-sufferer or lament psalm                              | Indirect | 43      | Psalms 22, 31, 35, 41, 69, 109                                   |
| Historical person or event typology                             | Indirect | 42      | Adam, Isaac, Joseph, Jonah, Moses                                |
| Cultic or institutional typology                                | Indirect | 30      | Passover, Day of Atonement, tabernacle, feasts                   |
| Text about Israel or the prophet's own time, applied by analogy | Indirect | 25      | Hosea 11:1; Jeremiah 31:15; Isaiah 6:9-10                        |
| Non-predictive YHWH text applied to Jesus                       | Indirect | 12      | Psalm 102:25-27; Isaiah 44:6; Exodus 3:14                        |
| Royal, liturgical or wisdom psalm (non-covenantal)              | Indirect | 10      | Psalms 8, 24, 68, 118                                            |
| Wisdom or theophany text                                        | Indirect | 9       | Proverbs 8; Angel of the LORD; Job 19:25                         |
| Thematic correspondence (NT does not cite)                      | Indirect | 9       | Jeremiah 31:22; Amos 8:9; Daniel 6:17                            |

**Confidence** (`classification_confidence`) rates how secure the classification and the link are. High: the NT makes the link explicitly and the criteria apply directly (153 entries). Moderate: the NT link is allusive, or the classification turns on a debated reading (164). Low: the link rests mainly on later interpretation (74).

**NT use** (`nt_use`) records how the NT handles the OT text: explicit fulfilment formula (27), explicit citation or typological reference (81), unmarked quotation (11), allusion or verbal echo (163), or no NT reference to this text (109).

## Verification method and results

No citation errors were found: every retrieved verse said what its entry claims it says. Each entry's `verification` field records how far its own references were checked.

| Check                          | Coverage                                                                                                              | Result                                                                                                                                                   |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OT verse text (KJV)            | All 525 OT references (first and last verse of each range)                                                            | All matched the entry's summary                                                                                                                          |
| NT verse text (KJV or BSB)     | 338 of 879 NT references (84 entries fully)                                                                           | All matched                                                                                                                                              |
| NT random sample               | 36 chapters chosen by seeded draw from the unchecked remainder (106 references)                                       | 0 errors; 95% upper bound on the error rate about 2.8% (rule of three)                                                                                   |
| MT and LXX numbering           | 11 mappings confirmed in the source tools (e.g. Psalm 22:16 = MT 22:17 = LXX 21:17; Malachi 4:5 = MT 3:23 = LXX 3:22) | Rule table applied to all 119 affected entries                                                                                                           |
| Textual-variant records        | Deuteronomy 32:43, Psalm 40:6, Isaiah 61:1, Amos 9:12, Isaiah 42:4 and others                                         | Notes added to the entries                                                                                                                               |
| Automated checks (`verify.py`) | All 405 entries                                                                                                       | 0 errors: field order, sequential ids, reference format, OT and NT book lists, Direct/Indirect consistent with basis, Psalm 22 and Types & Shadows rules |

The KJV text surfaced 4 wording points that the entries now state. Deuteronomy 32:43 in the KJV lacks the line Hebrews 1:6 quotes. Psalm 68:18 KJV reads 'received gifts', where Ephesians 4:8 has 'gave'. Isaiah 28:16 reads 'shall not make haste', where the NT has 'not be put to shame'. Judges 13:18 gives the Angel's name as 'secret', where the Hebrew means 'wonderful'.

23 groups of entries share the same OT reference (e.g. Isaiah 53:12 appears four times). Each entry in a group treats a distinct aspect of the verse, such as being numbered with transgressors versus interceding for them, so none was merged.

## Corrections and reclassifications

40 original entries changed: 25 were reclassified and 19 had content corrected (4 had both). Ids below are legacy ids from the 336-entry version, which stay fixed as entries are added; each entry's `legacy_id` field links it to its current id.

| Legacy id                            | Entry                                           | Change                                            | Reason                                                                                         |
| ------------------------------------ | ----------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 19, 122-129, 132, 135, 152, 179, 253 | 14 entries from Psalm 22                        | Direct to Indirect                                | Davidic lament; no NT text argues David could not be the speaker (contrast Psalm 16 in Acts 2) |
| 200                                  | Eternal and unchanging Creator (Ps 102)         | Direct to Indirect                                | Hymn to YHWH applied to the Son, not a prediction                                              |
| 211, 212                             | First and Last; only Savior (Isa 44:6; 43:11)   | Direct to Indirect                                | YHWH self-declarations, not predictions                                                        |
| 216                                  | Worshiped by angels (Deut 32:43; Ps 97:7)       | Direct to Indirect                                | Song and hymn texts; the clause exists only in 4QDeut-q and the LXX                            |
| 229                                  | The LORD's own arm (Isa 59:16)                  | Direct to Indirect                                | Describes YHWH's past action                                                                   |
| 241, 242                             | Isaiah 65:1-2                                   | Direct to Indirect                                | Paul redirects a text about Israel to the Gentiles                                             |
| 87                                   | No more traders (Zech 14:21)                    | Indirect to Direct (Low)                          | Future oracle the NT alludes to; flagged by the model                                          |
| 245                                  | Remnant saved (Isa 10:22-23)                    | Indirect to Direct                                | Future oracle applied to its original referent; flagged by the model                           |
| 249, 250                             | Ezekiel 17:22-24; Ezekiel 47 and Zechariah 14:8 | Indirect to Direct                                | Future oracles the NT alludes to                                                               |
| 81                                   | Enters Jerusalem on a donkey                    | Added Isaiah 62:11                                | Matthew 21:5 opens with Isaiah 62:11                                                           |
| 38                                   | A messenger sent ahead                          | Added Exodus 23:20                                | Mark 1:2 and Matthew 11:10 blend it with Malachi 3:1                                           |
| 88                                   | Despised and rejected                           | Added Mark 9:12                                   | Jesus' own allusion to Isaiah 53:3                                                             |
| 9, 225, 239                          | Davidic heir; name forever; Gentiles praise     | Added 2 Samuel 7:16, Psalm 45:17, 2 Samuel 22:50  | Parallel texts surfaced by the Payne cross-match                                               |
| 3, 4, 62                             | Abraham's offspring; Isaac; one Shepherd        | Added Genesis 12:7, Genesis 26:3-4, Ezekiel 37:25 | Gaps found in the supplied charts                                                              |
| 162                                  | Dies as the Passover lamb                       | Added 1 Peter 1:19, Hebrews 9:14                  | The 'lamb without blemish' of Exodus 12:5                                                      |
| 7                                    | Scepter departs from Judah                      | Explanation reworded; note added                  | Historical argument marked as debated; 'Shiloh = One Sent' etymology corrected                 |
| 209                                  | Angel of the LORD                               | Summary reworded                                  | KJV 'secret' vs Hebrew peli ('wonderful')                                                      |
| 96                                   | Cornerstone in Zion                             | Summary reworded                                  | MT 'not hasten' vs LXX/NT 'not be ashamed'                                                     |
| 187                                  | Servant highly exalted                          | Explanation reworded                              | Acts 3:13 pais = 'servant' (KJV 'Son')                                                         |
| 127, 128                             | Bones out of joint; heart melted                | Explanation reworded                              | NT does not cite these verses; claim softened                                                  |
| 14                                   | A woman will encompass a man                    | Summary reworded                                  | Closer to the Hebrew                                                                           |
| 200, 241                             | Psalm 102; Isaiah 65:1                          | Explanation reworded                              | To match reclassification                                                                      |

## Key textual findings

160 entries carry a `textual_notes` field. The cases below most affect how an entry should be read or cited; the full notes are in the dataset.

| Passage                                   | Issue                            | Evidence                                                                                                                        |
| ----------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Psalm 22:16                               | 'Pierced' vs 'like a lion'       | MT ka'ari; LXX oryxan 'they dug' (checked in Rahlfs, LXX 21:17); 5/6HevPs appears to read ka'aru. The NT never quotes the verse |
| Isaiah 7:14                               | almah vs parthenos               | Matthew follows the LXX; 1QIsa-a 'he/one will call'; near-fulfilment debate                                                     |
| Deuteronomy 32:43                         | Line quoted in Hebrews 1:6       | Absent from MT and KJV; present in 4QDeut-q and the LXX (confirmed in the variant record)                                       |
| Psalm 40:6                                | 'Body' vs 'ears'                 | Major LXX codices read soma, which Hebrews 10:5 follows; Rahlfs prints otia; no Qumran witness                                  |
| Isaiah 61:1                               | 'Recovery of sight to the blind' | LXX only; MT and four Qumran Isaiah scrolls lack it. Luke 4:18 follows the LXX and inserts Isaiah 58:6                          |
| Amos 9:11-12                              | 'Edom' vs 'mankind'              | Acts 15:17 follows the LXX; Mur88 agrees with MT                                                                                |
| Isaiah 53:11                              | 'He shall see light'             | 1QIsa-a, 1QIsa-b, 4QIsa-d and the LXX add 'light'; MT lacks it                                                                  |
| Isaiah 52:14                              | 'Marred' vs 'I anointed'         | 1QIsa-a mshchty, read by some as 'I anointed'; disputed                                                                         |
| Daniel 9:25                               | Seven and sixty-two weeks        | MT accent (athnach) separates them; KJV and Theodotion join them                                                                |
| Jeremiah 33:14-26                         | Branch oracle                    | Absent from the LXX (no Rahlfs text at 33:15)                                                                                   |
| Zechariah 12:10                           | 'On me' vs 'on him'              | MT 'me'; John 19:37 'him', as in Theodotion                                                                                     |
| Psalm 16:10                               | 'Corruption' vs 'pit'            | Acts 2:27 follows LXX diaphthora; MT shachat                                                                                    |
| Psalm 68:18                               | 'Received' vs 'gave' gifts       | Ephesians 4:8 agrees with the Targum and Syriac                                                                                 |
| Habakkuk 2:3                              | 'It will come' vs 'he will come' | LXX personal reading, which Hebrews 10:37 follows; classed Indirect for this reason                                             |
| Luke 23:34a; 22:43-44                     | Authenticity                     | Absent from P75, Vaticanus and others; bracketed in critical editions                                                           |
| Mark 15:28; Matthew 27:35b; Matthew 21:44 | Authenticity                     | KJV verses or clauses absent from the earliest manuscripts                                                                      |
| Matthew 27:9                              | Attributed to Jeremiah           | Wording from Zechariah 11:12-13, field motif from Jeremiah 32 and 19                                                            |
| Mark 1:2                                  | Attributed to Isaiah             | Composite of Malachi 3:1, Exodus 23:20 and Isaiah 40:3                                                                          |

The 47 `early_jewish_reception` notes show which texts were already read messianically before or alongside the NT: for example 4Q252 on Genesis 49:10, 4Q174 on 2 Samuel 7 and Psalm 2, 4Q175 on Numbers 24:17 and Deuteronomy 18:18, 4Q521 on Isaiah 61, and the Targum's 'my servant the Messiah' at Isaiah 52:13. These notes support Direct classifications; they do not decide them.

## New entries

69 entries were added (27 Direct, 42 Indirect); every OT verse they cite was read in the KJV before it was added. Each new entry has `legacy_id: null` and its source in `audit_changes`.

| Source of the addition                                           | Entries | Examples                                                                              |
| ---------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------- |
| Gaps found by cross-matching the Payne-based dataset             | 18      | 1 Chronicles 17:11-14; Ezekiel 21:27; 1 Samuel 2:10; Zechariah 10:4; Micah 2:13       |
| Candidates ranked by the text model (Payne-based dataset)        | 4       | Isaiah 8:17-18 (Hebrews 2:13); Psalm 45:3-5; Psalm 110:5-7; Genesis 49:11-12          |
| Gaps found in the user-supplied prophecy charts                  | 14      | Isaiah 6:1-3 (John 12:41); Isaiah 44:3; Leviticus 17:11; Genesis 5:24; Jeremiah 22:30 |
| NT quotations and allusions not yet covered                      | 9       | Micah 7:6; Isaiah 58:6 (Luke 4:18); Habakkuk 2:3; Haggai 2:6-7; Isaiah 50:8-9         |
| Neighbouring verses of oracles and psalms already in the dataset | 14      | Psalm 22:6, 22:11, 22:20-24; Micah 5:3; Zechariah 11:7-11; Isaiah 49:3                |
| Davidic-covenant and Davidic-king texts                          | 3       | Jeremiah 33:17; Hosea 3:5 with Jeremiah 30:9; Isaiah 16:5                             |
| Later interpretive traditions (marked Low confidence)            | 7       | Lamentations 1:12 and 4:20; Job 19:25-27; Joel 2:23 (Vulgate); Isaiah 48:16           |

The largest single gap was in Hebrews: Isaiah 8:17-18 is quoted in Hebrews 2:13 but was missing. Additions that rest only on later tradition are kept for completeness and labelled Low confidence with 'No NT reference' in `nt_use`, so a reviewer can filter them out in one step.

### Comparison with the supplied charts

Seven charts were checked line by line against the dataset: the '351 Old Testament Prophecies' list (items 1-27 shown), a poster of 25 prophecies, two prophecy-to-fulfilment infographics, and a diagram of the birth prophecies. Most of their items were already covered. They led to 14 new entries, 5 existing entries with added references, and 1 corrected note, each read in the KJV first.

| Chart item                                                   | Action                                                                                          |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Genesis 5:24 (Enoch, ascension illustrated)                  | New entry, Indirect, Low; its cited Mark 16:19 is in Mark's disputed longer ending              |
| Exodus 15:2 and Isaiah 12:2 (salvation, Yeshua)              | New entry, Indirect, Low (Hebrew wordplay on the name Jesus)                                    |
| Exodus 15:11 (holiness)                                      | New entry, Indirect, Low                                                                        |
| Genesis 49:10 (obedience of the peoples)                     | New entry, Direct, Low                                                                          |
| Isaiah 6:1-3 (Isaiah saw his glory)                          | New entry, Indirect, High: John 12:41 makes the link explicit                                   |
| Isaiah 44:3 (Spirit poured out)                              | New entry, Direct, Moderate                                                                     |
| Isaiah 46:9-10 (declares the future)                         | New entry, Indirect, Moderate (John 13:19)                                                      |
| Leviticus 17:11 (blood makes atonement)                      | New entry, Indirect, Moderate (Hebrews 9:22)                                                    |
| Psalm 31:11, 88:8, 88:18 (friends flee)                      | New entry, Indirect, Low                                                                        |
| Psalm 31:14-15 (my times are in your hand)                   | New entry, Indirect, Low                                                                        |
| Psalm 90:2 (from everlasting)                                | New entry, Indirect, Low                                                                        |
| Psalm 147:3 (heals the brokenhearted)                        | New entry, Indirect, Low; the matching phrase in KJV Luke 4:18 is absent from early manuscripts |
| Numbers 24:8 (infographic)                                   | New entry on Numbers 24:7-8, using the LXX 'a man shall come out of his seed'                   |
| Jeremiah 22:30, Jeconiah's curse (birth diagram)             | New entry, Indirect, Low; the diagram's '22:20' is an error                                     |
| Genesis 12:7; 26:2-5; Exodus 12:5; Ezekiel 37:25; Psalm 18:2 | Added to existing entries                                                                       |
| Isaiah 6:8 ('He would be sent by God')                       | Not added: Isaiah's own commission, never applied to Jesus in the NT                            |
| Psalm 100:5 ('source of good', Matthew 19:17)                | Not added: a general statement about God, not a messianic text                                  |

Two charts contain errors that should not be carried into the project.

- **The 'Prophecies of the Messiah' line infographic is unreliable.** It cites verses that do not exist (Psalm 45:0 and 45:70, Isaiah 80:3, Matthew 2:15-59, Matthew 23:38-99). It also lists texts with no messianic use (Psalm 119:19, Isaiah 17:2, Malachi 3:7) and labels 'hands and feet would be pierced' as Zechariah 12:10, which is Psalm 22:16. It appears to be machine-generated; do not cite it.
- **The 351-prophecy list** glosses Shiloh as 'One Sent' (Genesis 49:10, citing John 17:3). That meaning belongs to Siloam (John 9:7), not Shiloh. Its other items checked here are sound, though several are typological rather than predictive, and the dataset marks them so.

## Quantitative analysis

A logistic-regression classifier reproduces the Direct/Indirect labels with 83.2% out-of-fold accuracy (ROC AUC 0.89), against a 52.8% majority baseline: the labels are internally consistent. Unsupervised clustering does not recover them (adjusted Rand index 0.03). Model output prompted 3 corrections and 7 additions; every decision was made by manual review against the written criteria.

### Setup

| Item        | Value                                                                                                                                            |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Task        | Binary classification: Direct (1) vs Indirect (0)                                                                                                |
| Data        | 405 entries: 214 Direct, 191 Indirect                                                                                                            |
| Features    | TF-IDF of the OT summary (1-2 grams, min\_df 2, sublinear tf, English stop words); one-hot book group (7 levels), NT-use type (5), category (11) |
| Excluded    | classification\_basis (it defines the label), fulfilment text, verse references                                                                  |
| Model       | Logistic regression, L2, C = 2.0, class\_weight balanced                                                                                         |
| Validation  | Stratified 10-fold CV, shuffled, seed 7; every probability reported is out-of-fold                                                               |
| Comparisons | Majority class; text-only logistic regression (OT-summary TF-IDF alone)                                                                          |

### Classifier performance

| Model                          | Accuracy | Macro F1 | ROC AUC |
| ------------------------------ | -------- | -------- | ------- |
| Majority class (always Direct) | 52.8%    | 0.35     | 0.50    |
| Text-only logistic regression  | 75.3%    | 0.75     | 0.83    |
| Full logistic regression       | 83.2%    | 0.83     | 0.89    |

Confusion matrix for the full model at threshold 0.5. Precision for Direct is 0.83 and recall 0.86.

| Labelled \\ Predicted | Indirect | Direct |
| --------------------- | -------- | ------ |
| Indirect (191)        | 154      | 37     |
| Direct (214)          | 31       | 183    |

![ROC curves: full model AUC 0.89, text-only model AUC 0.83](src/assets/report/roc-curves.png)

_Out-of-fold predictions, 405 entries; 25 points sampled along each curve_

Below a false-positive rate of about 0.12 the two models are close, and text alone is slightly ahead. The full model's advantage comes between 0.15 and 0.30, where book group, NT use and category resolve entries whose wording is ambiguous.

![Histogram of out-of-fold P(Direct) for Direct and Indirect entries](src/assets/report/score-distribution.png)

_Out-of-fold predictions of the full model, 405 entries_

Indirect scores pile up near 0, where the typological and cultic entries sit, with a tail above 0.7. All 25 entries in that tail come from prophetic books; 17 of them are texts about Israel or statements about YHWH.

### What drives the predictions

![Largest model coefficients pushing toward Direct or Indirect](src/assets/report/model-coefficients.png)

_Coefficients of the L2 logistic regression refitted on all 405 entries; TF-IDF and one-hot features_

The model has largely learned two proxies: the prophetic book groups (prediction genre) and the Types & Shadows category (typology). Coefficients are on TF-IDF and one-hot scales, so compare them within a feature type, not across types.

Leakage caveat: the OT summaries were written by the annotator who assigned the labels, so words such as 'sufferer' or 'servant' can encode the labelling decision. Read 83.2% as how learnable the scheme is from its own annotations, not as an estimate of accuracy on unseen passages.

### Disagreement review

An entry is flagged when its out-of-fold score contradicts its label by more than 0.7 (p > 0.7 for an Indirect entry, p < 0.3 for a Direct one). The first run, on 391 entries, flagged 37. Review moved Zechariah 14:21 and Isaiah 10:22-23 to Direct and re-based Daniel 10:5-6 as a theophany text; 34 labels stood. The final run, on 405 entries, flags 32, and all stand for the reasons below.

| Label    | Classification basis                                            | Flagged | Why the label stands                                                           |
| -------- | --------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------ |
| Indirect | Text about Israel or the prophet's own time, applied by analogy | 11      | Prophetic-book wording, but the referent is Israel and the NT redirects it     |
| Indirect | Non-predictive text about YHWH                                  | 6       | Self-declarations such as Isaiah 44:6 sound predictive but are not predictions |
| Indirect | Thematic correspondence                                         | 4       | No NT citation, though the wording looks predictive                            |
| Indirect | Historical person or event typology                             | 3       | An event told in predictive-sounding words                                     |
| Indirect | Wisdom or theophany text                                        | 1       | Vision vocabulary                                                              |
| Direct   | Davidic-covenant promise or royal psalm                         | 3       | Psalm vocabulary pulls the score toward Indirect                               |
| Direct   | Patriarchal or Mosaic promise                                   | 2       | The Torah book group pulls the score toward Indirect                           |
| Direct   | Psalm 16 (Acts 2:29-31 rule)                                    | 2       | The rule rests on an NT argument the features cannot see                       |

### Clustering

Input: TF-IDF of the OT summary plus fulfilment explanation, reduced to 60 SVD components, L2-normalised, then K-Means. Silhouette rises steadily from 0.035 at k = 4 to 0.068 at k = 14, the search limit, so there is weak cluster structure and no natural k. The adjusted Rand index against the labels is 0.03 at k = 14 and -0.001 at k = 2; against category it is 0.09.

![Share of Direct entries in each of the 14 K-Means clusters](src/assets/report/kmeans-clusters.png)

_K-Means, k = 14, on 60 SVD components of TF-IDF (OT summary + fulfilment explanation); cluster names are the top centroid terms_

Only the two extremes line up with a label: the 'return' cluster (eschatological oracles) and the 'servant' cluster (Isaiah 53). Most clusters mix the two classes, because a topic such as the passion holds both Servant oracles and lament psalms. Use the clusters to browse the dataset, not to classify it.

### Candidate discovery

The 258 messianic items in the Payne-based Bible Prophecy Explorer dataset were matched verse by verse; 20 OT passages were not covered. Each was scored with the text-only model (trained on this dataset), then reviewed by hand. Result: 4 new entries, 3 references added to existing entries, 13 declined or already covered.

![Text-model scores and decisions for 20 uncovered passages](src/assets/report/candidate-scores.png)

_Text-only logistic regression trained on this dataset, applied to the Payne-dataset summaries of the 20 uncovered passages_

Added passages score 0.45 to 0.84 and declined ones 0.31 to 0.54, so the ranges overlap: the score orders the review queue, and the decision rests on NT usage. The candidate texts are Payne's summaries rather than this dataset's, so these scores are also out of distribution.

A vector-similarity search seeded with Isaiah 53:5, Zechariah 12:10 and Hebrews 2:13 returned mostly lament and judgment texts. Only 2 of 28 hits were relevant (Lamentations 4:20 and Zechariah 10:4, already added); Isaiah 30:20 remains an open candidate. High recall, low precision: useful for surfacing, not for selecting.

## Limitations and items for theological review

The classifications are defensible under the stated criteria, but several rest on judgments a review panel may set differently. These decisions most affect the totals:

- **Psalm 22 (17 entries, Indirect).** Classed as Davidic typology because no NT text argues David could not be the speaker. Many conservative interpreters read it as directly prophetic. Changing the rule would move 17 entries to Direct.
- **Royal psalms (Psalms 21, 45, 72, Direct).** Counted with the Davidic-covenant promises because they were read messianically in Second Temple Judaism and the NT. Critical scholarship often reads them as typological.
- **Contested oracles kept Direct, Moderate or Low confidence.** These include Isaiah 7:14 (near fulfilment), Genesis 3:15 (individual or collective seed), Daniel 9:24-27 (chronology; subject of 9:27), Deuteronomy 18:15 (one prophet or a line of prophets), and Micah 5:1 and Zechariah 11 (sign-act).
- **Applications of YHWH texts.** Future YHWH texts are Direct; hymns and self-declarations are Indirect. This keeps the binary consistent but may read oddly where the NT's christological claim is strongest (Isaiah 45:23 is Direct, Isaiah 44:6 Indirect).

Verification limits:

- 541 of 879 NT references were not retrieved one by one. The random sample bounds their error rate (about 2.8% at 95%) but does not rule out an isolated error.
- The NIV, NA28 and BHS were not consulted directly. Manuscript witnesses for NT variants are cited from standard critical apparatus, not checked in the tools.
- Three Qumran readings come from scholarship, not from the variant database: Isaiah 52:14 and 53:9 in 1QIsa-a and the Nahal Hever reading of Psalm 22:16. The notes mark them as disputed.
- Some Targum and rabbinic attributions (e.g. Zechariah 10:4, Psalm 21, 2 Samuel 23:3) should be checked against a critical Targum edition before publication.

## Dataset schema

The root object is `{"prophecies": [...]}`. The seven original fields keep their names and meaning, and ten fields were added among them, so code that reads fields by name still works.

| Field                       | Type             | Content                                                               |
| --------------------------- | ---------------- | --------------------------------------------------------------------- |
| `id`                        | integer          | Sequential, grouped by category                                       |
| `legacy_id`                 | integer or null  | Id in the 336-entry version; null for new entries                     |
| `category`                  | string           | One of 11 categories, Lineage & Birth to Second Coming & Future Reign |
| `prophecy_type`             | string           | Direct or Indirect                                                    |
| `classification_basis`      | string           | One of the 14 bases above, with its definition                        |
| `classification_confidence` | string           | High, Moderate or Low                                                 |
| `prophecy_title`            | string           | Short title                                                           |
| `old_testament_references`  | array of strings | English (KJV) numbering, e.g. Psalm 22:16                             |
| `old_testament_summary`     | string           | What the OT text says                                                 |
| `new_testament_references`  | array of strings | English numbering                                                     |
| `nt_use`                    | string           | One of the 5 NT-use types                                             |
| `fulfillment_explanation`   | string           | How the NT connects the text to Jesus                                 |
| `versification_note`        | string           | MT and LXX numbering where it differs; empty otherwise                |
| `textual_notes`             | string           | MT, LXX, DSS and Greek NT issues; empty if none                       |
| `early_jewish_reception`    | string           | Qumran, Targum, pseudepigrapha and rabbinic readings; empty if none   |
| `verification`              | string           | How far this entry's references were checked against source texts     |
| `audit_changes`             | array of strings | What the audit changed, or the source of a new entry                  |
