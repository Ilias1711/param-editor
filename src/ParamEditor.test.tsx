import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ParamEditor } from './App';

describe('ParamEditor', () => {
  const params = [
    { id: 1, name: 'Наименование', type: 'string' as const },
    { id: 2, name: 'Описание', type: 'string' as const },
  ];

  const model = {
    paramValues: [
      { paramId: 1, value: 'Изначальное наименование' },
      { paramId: 2, value: 'Изначальное описание' },
    ],
  };

  test('отображает поля по params', () => {
    render(<ParamEditor params={params} model={model} />);
    expect(screen.getByText('Наименование:')).toBeInTheDocument();
    expect(screen.getByText('Описание:')).toBeInTheDocument();
  });

  test('инициализируется значениями из model.paramsValues', () => {
    render(<ParamEditor params={params} model={model} />);
    const input1 = screen.getByDisplayValue('Изначальное наименование');
    const input2 = screen.getByDisplayValue('Изначальное описание');
    expect(input1).toBeInTheDocument();
    expect(input2).toBeInTheDocument();
  });

  test('меняет значение при вводе', () => {
    render(<ParamEditor params={params} model={model} />);
    const input1 = screen.getByDisplayValue('Изначальное наименование');
    fireEvent.change(input1, { target: { value: 'Новое наименование' } });
    expect((input1 as HTMLInputElement).value).toBe('Новое наименование');
  });

  test('добавляет значение для параметра, которого не было в model', () => {
    const modelWithoutSecond = {
      paramValues: [{ paramId: 1, value: 'Только первое' }],
    };
    render(<ParamEditor params={params} model={modelWithoutSecond} />);
    const inputs = screen.getAllByRole('textbox');
    const input2 = inputs[1];
    expect((input2 as HTMLInputElement).value).toBe('');
    fireEvent.change(input2, { target: { value: 'Добавленное описание' } });
    expect((input2 as HTMLInputElement).value).toBe('Добавленное описание');
  });
});