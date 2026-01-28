import React, { useState, useEffect, ChangeEvent } from 'react';

export type Param = {
  id: number;
  name: string;
  type: 'string';
};

export type ParamValue = {
  paramId: number;
  value: string;
};

export type Model = {
  paramValues: ParamValue[];
};

export type Props = {
  params: Param[];
  model: Model;
};

interface ParamInputProps {
  param: Param;
  value: string;
  onChange: (paramId: number, value: string) => void;
}

const ParamInput: React.FC<ParamInputProps> = ({ param, value, onChange }) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(param.id, e.target.value);
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <label
        htmlFor={`param-${param.id}`}
        style={{ display: 'block', marginBottom: '0.25rem' }}
      >
        {param.name}:
      </label>
      <input
        id={`param-${param.id}`}
        type="text"
        value={value}
        onChange={handleChange}
        style={{ width: '100%', padding: '0.5rem' }}
      />
    </div>
  );
};

export const ParamEditor: React.FC<Props> = ({ params, model }) => {
  const [paramValues, setParamValues] = useState<ParamValue[]>(
    model.paramValues
  );

  useEffect(() => {
    setParamValues(model.paramValues);
  }, [model]);

  const handleChange = (paramId: number, value: string) => {
    setParamValues((prev) => {
      const existing = prev.find((pv) => pv.paramId === paramId);
      if (existing) {
        return prev.map((pv) =>
          pv.paramId === paramId ? { ...pv, value } : pv
        );
      } else {
        return [...prev, { paramId, value }];
      }
    });
  };

  const getModel = (): Model => {
    return { paramValues };
  };

  const getValue = (paramId: number): string => {
    const found = paramValues.find((pv) => pv.paramId === paramId);
    return found ? found.value : '';
  };

  useEffect(() => {
    console.log('Current model:', getModel());
  }, [paramValues]);

  return (
    <div style={{ padding: '1rem', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Редактор параметров</h2>
      {params.map((param) => (
        <ParamInput
          key={param.id}
          param={param}
          value={getValue(param.id)}
          onChange={handleChange}
        />
      ))}
      <button
        onClick={() => alert(JSON.stringify(getModel(), null, 2))}
        style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}
      >
        Получить модель (alert)
      </button>
    </div>
  );
};

const defaultParams: Param[] = [
  { id: 1, name: 'Наименование', type: 'string' },
  { id: 2, name: 'Описание', type: 'string' },
  { id: 3, name: 'Цвет', type: 'string' },
];

const defaultModel: Model = {
  paramValues: [
    { paramId: 1, value: 'Товар 1' },
    { paramId: 2, value: 'Это описание товара' },
  ],
};

const App: React.FC = () => {
  return (
    <div className="App">
      <ParamEditor params={defaultParams} model={defaultModel} />
    </div>
  );
};

export default App;