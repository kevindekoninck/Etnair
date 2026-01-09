import * as React from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

type Props = {
  dates?: Date[]; // dates disponibles (optionnel)
  fromDate?: Date; // date minimale à partir de laquelle on peut sélectionner
  onSelect?: (dates: Date[]) => void;
};

export default function CalendarAnnonce({ dates, fromDate, onSelect }: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Détermine les dates disponibles
  let availableDates: Date[] = [];

  if (dates && dates.length > 0) {
    // Page réservation : on filtre les dates passées
    availableDates = dates.map((d) => new Date(d)).filter((d) => d >= today);
  }

  const minSelectable = fromDate || today; // Page ajout annonce : à partir d'une date minimale

  const [selectedDates, setSelectedDates] = React.useState<Date[]>([]);

  const handleSelect = (date: Date) => {
    // Vérifie si la date est valide
    const isSelectable =
      availableDates.length > 0
        ? availableDates.some((d) => d.toDateString() === date.toDateString())
        : date >= minSelectable;

    if (!isSelectable) return;

    let newSelection: Date[] = [];

    if (selectedDates.some((d) => d.toDateString() === date.toDateString())) {
      newSelection = selectedDates.filter(
        (d) => d.toDateString() !== date.toDateString()
      );
    } else {
      newSelection = [...selectedDates, date];
    }

    setSelectedDates(newSelection);
    onSelect?.(newSelection);
  };

  return (
    <div className="dark:bg-[#1f1e22e1] bg-[#fffde4e1] p-4 rounded-lg w-full max-w-md mx-auto">
      <h2 className="dark:text-white text-black text-lg font-bold mb-4 text-center">
        Sélection des dates
      </h2>

      <DayPicker
        mode="multiple"
        selected={selectedDates}
        onDayClick={handleSelect}
        modifiers={{
          available: availableDates.length > 0 ? availableDates : undefined,
        }}
        modifiersClassNames={{
          available:
            "bg-green-500 text-white rounded-md hover:bg-green-600 cursor-pointer",
        }}
        disabled={(date) => {
          if (availableDates.length > 0) {
            // Page réservation : désactive tout ce qui n'est pas dans availableDates
            return !availableDates.some(
              (d) => d.toDateString() === date.toDateString()
            );
          }
          // Page ajout annonce : désactive tout avant minSelectable
          return date < minSelectable;
        }}
      />
    </div>
  );
}
