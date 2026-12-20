---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Ένα πορτοφόλι, SDK και δίκτυο ανοιχτού κώδικα για W3C Verifiable Credentials, με CLI και skill για agents για την έκδοση σημάτων, και connector MCP που επιτρέπει στο Claude ή στο ChatGPT να διαβάζει τα διαπιστευτήρια ενός εκπαιδευόμενου και να αποθηκεύει συνόψεις συνεδρίας ως επαληθεύσιμα αρχεία."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Αυτόματη μηχανική μετάφραση αυτής της αγγλικής σελίδας, που δεν έχει ακόμη ελεγχθεί από φυσικό ομιλητή."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Αυτόματη μηχανική μετάφραση αυτής της αγγλικής σελίδας, που δεν έχει ακόμη ελεγχθεί από φυσικό ομιλητή.*

Το **LearnCard** είναι η προσπάθεια ανοιχτού κώδικα του Learning Economy Foundation για ένα [[learner-identity|μαθησιακό αρχείο διά βίου]] που στηρίζει τη [[lifelong-learning|διά βίου μάθηση]] και που το κρατά ο εκπαιδευόμενος και όχι το ίδρυμα: μια εφαρμογή πορτοφολιού σε web, iOS και Android μαζί με SDK και δίκτυο για την έκδοση W3C Verifiable Credentials, συνήθως Open Badges 3.0, ώστε ένα σήμα που αποκτήθηκε σε ένα σύστημα να επαληθεύεται σε άλλο χωρίς κλήση στον εκδότη.

## Τι μπορείτε να κάνετε με αυτό

**Να εκδώσετε διαπιστευτήριο σε όποιον έχει διεύθυνση email.** Η ροή είναι εκδότης → διαπιστευτήριο → κάτοχος → επαληθευτής. Το `send()` παραδίδει σε προφίλ, DID ή email ή τηλέφωνο μέσω ενός Universal Inbox που δίνει στον παραλήπτη σύνδεσμο διεκδίκησης· κατά τη διεκδίκηση το διαπιστευτήριο αποθηκεύεται κρυπτογραφημένο κάτω από DID που ελέγχει ο κάτοχος. Ο εκδότης μπορεί να σημειώσει την κατάσταση ενός διαπιστευτηρίου αλλά δεν φτάνει στο αντίγραφο των δεδομένων του κατόχου.

**Να δώσετε σε έναν βοηθό ΤΝ το πραγματικό αρχείο του εκπαιδευόμενου.** Ο connector MCP στο `https://mcp.learncard.ai/` επιτρέπει στο Claude (Pro ή ανώτερο) ή στο ChatGPT (Plus ή ανώτερο) να διαβάσει τα διαπιστευτήρια ενός εκπαιδευόμενου με τη συγκατάθεσή του, ώστε η διδακτική στήριξη να βασιστεί σε ό,τι έχει αποδεδειγμένα κάνει το άτομο — και να αποθηκεύσει μια σύνοψη συνεδρίας πίσω ως επαληθεύσιμο διαπιστευτήριο. Ο εκπαιδευόμενος εγκρίνει την πρόσβαση κατά τη σύνδεση και μπορεί να αποσυνδεθεί.

**Να χτίσετε πάνω του από έναν agent.** Το `npx @learncard/cli skill install` γράφει ένα skill LearnCard σε έργο Claude Code, Cursor ή Codex, και η τεκμηρίωση δημοσιεύει `llms.txt`, `llms-full.txt` και κάθε σελίδα ως `.md`. Το CLI επιστρέφει μία γραμμή JSON ανά εντολή, αρνείται εγγραφές χωρίς `--write`, και η καθοδήγηση για agents είναι σαφής: μείνετε στο `--network staging`, μην ρωτάτε ποτέ, μην εκτυπώνετε ποτέ το seed.

**Να χρησιμοποιήσετε τα [[open-source|ανοιχτού κώδικα]] μέρη χωρίς τα φιλοξενούμενα.** Το πορτοφόλι, το SDK και το δίκτυο βρίσκονται σε ένα αποθετήριο MIT· η αδελφή πλατφόρμα, LearnCloud, είναι φιλοξενούμενη υπηρεσία LER.

## Σε ποιους απευθύνεται

Σε γραμματείς, σχεδιαστές προγραμμάτων και ομάδες [[edtech-platform|πλατφόρμας]] που θέλουν φορητά μικροδιαπιστευτήρια· σε προγραμματιστές που χτίζουν βοηθούς διδασκαλίας ή πίνακες ελέγχου πάνω σε μαθησιακά αρχεία· σε εκπαιδευόμενους που θέλουν ένα πορτοφόλι για σχολεία, λέσχες και εργοδότες.

## Σημειώσεις και επιφυλάξεις

Οι λειτουργίες που απευθύνονται στην ΤΝ στηρίζονται σε πληρωμένα επίπεδα συνομιλίας, και ο connector διαβάζει πορτοφόλι μόνο αν το επιτρέψει ο εκπαιδευόμενος. Η έκδοση σε παραγωγή είναι πράξη στον πραγματικό κόσμο: η τεκμηρίωση για agents λέει ότι μια αποστολή δεν ανακαλείται, και το seed στο `.env` ενός φακέλου είναι όλη η εξουσία του εκδότη, άρα ο κανόνας του staging στο CLI δεν είναι τυπικότητα. Τα ψηφιακά σήματα έχουν μακρά ιστορία χαμηλής υιοθέτησης, και μια τυπική μορφή λύνει την επαλήθευση, όχι το αν κάποιος επαληθεύει.

Το ίδιο ίδρυμα τρέχει το LearnCloud, το ScoutPass (το πορτοφόλι του World Scouting, που λέει ότι εξέδωσε πάνω από 70,000 σήματα την πρώτη του εβδομάδα), το SuperSkills! με το Ίδρυμα LEGO, το Metaversity, το Skills Bridge και το Internet of Education.

## Συνδεδεμένες έννοιες

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
