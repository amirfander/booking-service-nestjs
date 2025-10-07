import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { DomainError } from '../../domain/errors/domain-error';
import { ApplicationErrorMapper } from '../mappers/application-error.mapper';

@Catch(DomainError)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainError, host: ArgumentsHost) {
    const httpException: HttpException =
      ApplicationErrorMapper.toHttp(exception);

    throw httpException;
  }
}
