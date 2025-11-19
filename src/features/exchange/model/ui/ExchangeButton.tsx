import React, { useEffect, useState } from 'react';
import { useExchangeRequest } from '../useExchangeRequest';
import './ExchangeButton.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from '../../../../app/providers/router/routers';
import Button from '../../../../shared/ui/Button/Button';
import { StatusModal } from '../../../../shared/ui/modal/StatusModal';

interface ExchangeButtonProps {
  toUserId: number;
  skillId: number;
  fromUserId?: number;
}

const ExchangeButton: React.FC<ExchangeButtonProps> = ({
  toUserId,
  skillId,
  fromUserId,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const { createExchangeRequest, checkDuplicateRequest } = useExchangeRequest();
  const [hasBeenCreated, setHasBeenCreated] = useState(false);
  const [isStatusModalOpen, setStatusModalOpen] = useState(false);

  const handleClick = async () => {
    if (!fromUserId) {
      navigate(routes.auth.login, { state: { from: location.pathname } });
    }

    try {
      const hasBeenCreated = await createExchangeRequest(toUserId, skillId);

      setHasBeenCreated(hasBeenCreated);
      if (hasBeenCreated) {
        setStatusModalOpen(true);
      }
    } catch (e) {
      if (e === 'Пользователь не авторизован') {
        navigate(routes.auth.login, { state: { from: location.pathname } });
        return;
      }
      if (e === 'Такая заявка уже существует') {
        alert('Такая заявка уже существует');
        return;
      }

      console.error(e);
    }
  };

  useEffect(() => {
    if (!fromUserId) return;
    checkDuplicateRequest(fromUserId, toUserId, skillId).then((res) => {
      setHasBeenCreated(res);
    });
  }, [toUserId, fromUserId, skillId]);

  return (
    <div>
      <Button
        onClick={handleClick}
        className="exchange-button"
        disabled={hasBeenCreated}
        text={hasBeenCreated ? 'Обмен предложен' : 'Предложить обмен'}
      />

      <StatusModal
        isOpen={isStatusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        type="info"
        onButtonClick={() => setStatusModalOpen(false)}
      />
    </div>
  );
};

export default ExchangeButton;
