---
title: "OmniEdu"
created: "2026-11-29T11:46:59-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Ανοιχτά θεμελιώδη μοντέλα K–12 στα 4B, 9B και 27B, που κυκλοφορούν με το μείγμα οδηγιών, τον αγωγό δεδομένων, τη διαμόρφωση λεπτορρύθμισης και ένα κιτ εργαλείων αξιολόγησης."
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "Αυτόματη μηχανική μετάφραση αυτής της αγγλικής σελίδας, που δεν έχει ακόμη ελεγχθεί από φυσικό ομιλητή."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*Αυτόματη μηχανική μετάφραση αυτής της αγγλικής σελίδας, που δεν έχει ακόμη ελεγχθεί από φυσικό ομιλητή.*

Το **OmniEdu** είναι η δημοσιευμένη πλευρά της [[omniedu-open-educational-foundation-models-2026|εργασίας OmniEdu]]: τρία μοντέλα K–12 στα 4B, 9B και 27B πάνω σε βάσεις Qwen, που δημοσιεύονται μαζί με το μείγμα οδηγιών των 69.999 παραδειγμάτων, τον αγωγό έξι σταδίων που το παρήγαγε, τη διαμόρφωση λεπτορρύθμισης και ένα κιτ εργαλείων αξιολόγησης. Η εργασία αναφέρει τι βαθμολογίες πετυχαίνουν τα μοντέλα· το αποθετήριο είναι αυτό που επιτρέπει σε ένα εργαστήριο ή μια σχολική περιφέρεια να τα φιλοξενήσει και να τα επανεκπαιδεύσει.

## Τι μπορείτε να κάνετε με αυτό

Τρέξτε μόνοι σας οποιαδήποτε από τις τρεις κλίμακες. Τα βάρη BF16 φτάνουν συνολικά 8,46, 17,53 και 50,96 GiB ως safetensors, και οι εκδόσεις FP8 κόβουν το κατέβασμα κατά 37–44% (5,14, 11,09 και 28,30 GiB), με μια έκδοση Pro του Νοεμβρίου 2026 να προσθέτει builds GGUF για τοπική εκτέλεση. Το αποθετήριο παρέχει μια συνταγή vLLM για endpoint συμβατό με OpenAI σε πλαίσιο 32.768 tokens με τη σκέψη απενεργοποιημένη, αφού η εκπαίδευση χρησιμοποίησε πρότυπο χωρίς σκέψη. Ένα πακέτο Python `omniedu` περιτυλίγει συνομιλία, είσοδο εικόνας, διδακτικές οδηγίες ειδικές για την εργασία, εκτελέσεις παρτίδων JSONL και μια σουίτα αξιολόγησης που καλύπτει δώδεκα εκπαιδευτικά και γενικά σημεία αναφοράς, με βαθμολόγηση για ανοιχτές απαντήσεις. Το μείγμα οδηγιών φορτώνεται από το Hugging Face ως `core_v6_full_system_prompted`, και οι κατάλογοι `data_preparation/` και `training/` περιέχουν τον αγωγό και τη διαμόρφωση LLaMA-Factory πίσω από την [[llm-training-and-fine-tuning|λεπτορρύθμιση]] πλήρων παραμέτρων.

## Σε ποιους απευθύνεται

Σε διδάσκοντες και ερευνητές που θέλουν μια αναπαραγώγιμη βάση αναφοράς K–12 που μπορούν να επιθεωρήσουν αντί για μια κλήση API· σε προγραμματιστές που χτίζουν ένα επίπεδο [[intelligent-tutoring|ευφυούς διδασκαλίας]] ή [[scaffolding|στηρικτικής υποστήριξης]] πάνω σε βάρη που φιλοξενούν οι ίδιοι· και σε ομάδες που μελετούν τον σχεδιασμό εποπτείας, αφού κάθε παράδειγμα στο μείγμα χαρακτηρίζεται ως προς την ικανότητα και όχι ως προς το μάθημα ή την πηγή.

## Σημειώσεις και επιφυλάξεις

Ο κώδικας είναι Apache-2.0· τα βάρη και κάθε σύνολο δεδομένων και σημείο αναφοράς τρίτων κρατούν τις δικές τους άδειες, οπότε η εμπορική ανάπτυξη χρειάζεται δική της αναθεώρηση. Ένα μικρότερο κατέβασμα FP8 δεν εγγυάται μικρότερη μνήμη εξυπηρέτησης — το Transformers μπορεί να αποσυμπιέσει τα κατά μπλοκ βάρη FP8 κατά τη φόρτωση, γι' αυτό το αποθετήριο παραπέμπει στο vLLM για αυτή τη μορφή, και ο πύργος όρασης μένει μη κβαντισμένος. Οι συγγραφείς δηλώνουν ότι οι βαθμολογίες [[benchmark|σημείων αναφοράς]] δεν τεκμηριώνουν [[learning-gains|μαθησιακά οφέλη]] στην τάξη και ότι οι έξοδοι χρειάζονται αναθεώρηση από εκπαιδευτικό πριν από χρήση με συνέπειες. Τα δικά τους αποτελέσματα είναι άνισα: ένα ιδιόκτητο μοντέλο εξακολουθεί να προηγείται στο ποσοστό νικών στη στηρικτική υποστήριξη, και η διάγνωση κατάστασης γνώσης φτάνει το πολύ κοντά στο 54%.
